window.DATA = window.DATA || {};
DATA.kafkaPartitioningGuide = {
  "name": "Apache Kafka Partitioning Guide",
  "kind": "guide",
  "sectionFor": "Apache Kafka",
  "sectionTitle": "Kafka partitioning and keys",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Partition creation",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "What a partition is",
          "notes": "A topic is split into partitions, and a partition is an ordered, append-only log identified by a topic name and a 0-based partition number. Each partition has one leader replica that serves reads and writes, plus follower replicas that copy the log. Ordering is guaranteed within one partition only, so partitions are both the unit of parallelism and the unit of ordering. A partition is created with the topic; it is not created per key or per message.",
          "code": "Topic: orders\n  partition 0: 0 1 2 3 4 ...   <- ordered offsets\n  partition 1: 0 1 2 3 ...     <- leader + follower replicas\n  partition 2: 0 1 2 3 4 5 ...\n\nRule: same partition + offset = one record's position.\nOrdering guarantee: within a partition, not across partitions.",
          "type": "topic"
        },
        {
          "title": "Create a topic with an explicit partition count",
          "notes": "Choose the partition count when you create the topic. The CLI and AdminClient both set numPartitions and replicationFactor explicitly. Six partitions allow up to six active consumers in one group; three replicas tolerate broker loss when min.insync.replicas is set appropriately. Size partitions from target throughput and consumer parallelism, not from the number of keys.",
          "code": "kafka-topics.sh --bootstrap-server localhost:9092 \\\n  --create --topic orders --partitions 6 --replication-factor 3\n\nkafka-topics.sh --bootstrap-server localhost:9092 \\\n  --describe --topic orders\n\n// Java AdminClient\ntry (Admin admin = Admin.create(\n        Map.of(AdminClientConfig.BOOTSTRAP_SERVERS_CONFIG, \"localhost:9092\"))) {\n    NewTopic orders = new NewTopic(\"orders\", 6, (short) 3);\n    admin.createTopics(List.of(orders)).all().get();\n}",
          "type": "topic"
        },
        {
          "title": "Auto-creation and broker defaults",
          "notes": "When auto.create.topics.enable=true, requesting metadata for a missing topic can auto-create it using the broker's default num.partitions (1 in Kafka 4.0) and default replication settings. That is convenient for local tests and risky in production: a typo in a topic name creates a one-partition topic with no ordering headroom. Disable auto-creation on production brokers and provision topics explicitly through IaC, the CLI or AdminClient.",
          "code": "# Kafka 4.0 defaults in ServerLogConfigs:\nauto.create.topics.enable = true\nnum.partitions            = 1\n\n# Production recommendation: explicit topic creation\nauto.create.topics.enable = false\n# Then create topics with the intended partitions and replicas.",
          "type": "topic"
        },
        {
          "title": "Leaders, replicas, and adding partitions",
          "notes": "For each partition Kafka elects a leader from the in-sync replicas (ISR); producers and consumers talk to that leader. You can increase a topic's partition count later with --alter, but you cannot decrease it. Existing records stay in their old partitions, while new records are hashed using the new partition count, so the same key can move to a different partition and lose ordering across the change. Plan partition count before relying on key ordering.",
          "code": "kafka-topics.sh --bootstrap-server localhost:9092 \\\n  --alter --topic orders --partitions 12\n\n# Before: partition = murmur2(key) % 6\n# After:  partition = murmur2(key) % 12\n# \"order-42\" may move from partition 3 to partition 9.\n# Old records are not moved. Consumers now see that key on both partitions.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://github.com/apache/kafka/blob/4.0/server-common/src/main/java/org/apache/kafka/server/config/ServerLogConfigs.java",
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/admin/NewTopic.html",
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/admin/Admin.html"
      ]
    },
    {
      "version": "Producer keys and routing",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Choose a stable key, not a random unique id",
          "notes": "The key identifies the ordering group, typically an entity id such as orderId, userId, deviceId or accountId. Every event for that entity must use the same key so it lands on the same partition. Do not generate a new random UUID for every event if events for one order need ordering: each event will hash to a different partition. Different keys can still share a partition; a partition is not exclusive to one key.",
          "code": "Good keys:\n  order events     -> orderId     (\"order-42\")\n  user activity    -> userId      (\"user-1042\")\n  device telemetry -> deviceId    (\"device-7f3a\")\n\nBad key for ordering:\n  each event -> UUID.randomUUID()  // scatters one order across partitions\n\nAlso keep key serialization consistent: String \"42\" and Long 42\nproduce different key bytes and can map to different partitions.",
          "type": "topic"
        },
        {
          "title": "Send a keyed record from the producer",
          "notes": "Pass the key in ProducerRecord (topic, key, value) or call KafkaTemplate.send(topic, key, value). Serialize the key with a configured key serializer such as StringSerializer, LongSerializer or a schema-aware serializer. RecordMetadata.partition() confirms which partition the partitioner selected, which is useful for logs and tests.",
          "code": "// Plain Kafka client\nProperties props = new Properties();\nprops.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, \"localhost:9092\");\nprops.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class.getName());\nprops.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, StringSerializer.class.getName());\nprops.put(ProducerConfig.ACKS_CONFIG, \"all\");\nprops.put(ProducerConfig.ENABLE_IDEMPOTENCE_CONFIG, true);\n\ntry (KafkaProducer<String, String> producer = new KafkaProducer<>(props)) {\n    ProducerRecord<String, String> record =\n        new ProducerRecord<>(\"orders\", \"order-42\", payloadJson);\n    producer.send(record, (metadata, error) -> {\n        if (error != null) {\n            log.error(\"send failed\", error);\n        } else {\n            log.info(\"topic={} partition={} offset={}\",\n                metadata.topic(), metadata.partition(), metadata.offset());\n        }\n    });\n}\n\n// Spring Kafka\nkafkaTemplate.send(\"orders\", orderId, payloadJson);",
          "type": "topic"
        },
        {
          "title": "How the default partitioner maps a key to a partition",
          "notes": "Kafka's built-in partitioner hashes the serialized key bytes with murmur2, makes the hash non-negative and takes modulo the current partition count: partition = toPositive(murmur2(keyBytes)) % numPartitions. This is deterministic for the same key bytes and same partition count, but it does not create a separate partition per key. When no key and no partition are specified, the default producer uses sticky partitioning: it fills one partition until batch.size bytes are produced, then switches.",
          "code": "// BuiltInPartitioner (Kafka 4.0)\npublic static int partitionForKey(byte[] serializedKey, int numPartitions) {\n    return Utils.toPositive(Utils.murmur2(serializedKey)) % numPartitions;\n}\n\n// Keyed record: deterministic partition while partition count is unchanged\n// Keyless record: sticky batch to one partition until batch.size, then switch\n// RoundRobinPartitioner: sends consecutive records to different partitions,\n//                         ignoring the key unless you implement your own logic",
          "type": "topic"
        },
        {
          "title": "The producer chooses the partition, not the broker",
          "notes": "The broker does not hash the key to decide where a record goes. The producer fetches cluster metadata, runs its partitioner locally, picks a partition, and sends a ProduceRequest to that partition's leader. The broker appends the record to the requested partition and returns the offset. This is why a custom partitioner or an explicit ProducerRecord partition overrides key hashing, and why changing the key, serializer or partitioner changes routing.",
          "code": "// 1. Explicit partition: skips the partitioner's key hash\nProducerRecord<String, String> fixed =\n    new ProducerRecord<>(\"orders\", 2, \"order-42\", payloadJson);\n\n// 2. Custom partitioner: configured on the producer\npublic final class KeyHashPartitioner implements Partitioner {\n    @Override\n    public int partition(String topic, Object key, byte[] keyBytes,\n                         Object value, byte[] valueBytes, Cluster cluster) {\n        int count = cluster.partitionsForTopic(topic).size();\n        if (keyBytes == null) return 0; // use default if you need keyless spread\n        return Math.floorMod(Arrays.hashCode(keyBytes), count);\n    }\n\n    @Override public void configure(Map<String, ?> configs) {}\n    @Override public void close() {}\n}\n\nprops.put(ProducerConfig.PARTITIONER_CLASS_CONFIG,\n    KeyHashPartitioner.class.getName());",
          "type": "topic"
        }
      ],
      "sources": [
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/producer/ProducerRecord.html",
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/producer/Partitioner.html",
        "https://github.com/apache/kafka/blob/4.0/clients/src/main/java/org/apache/kafka/clients/producer/ProducerConfig.java",
        "https://github.com/apache/kafka/blob/4.0/clients/src/main/java/org/apache/kafka/clients/producer/internals/BuiltInPartitioner.java"
      ]
    },
    {
      "version": "Consumer groups and assignment",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "How consumers learn their partitions",
          "notes": "A consumer does not choose partitions when it subscribes. Consumers with the same group.id join a consumer group; Kafka's group protocol assigns each partition to at most one member of that group at a time. The client then fetches only its assigned TopicPartitions. In the classic protocol the group coordinator manages membership and the group leader computes the assignment with the configured partition.assignment.strategy; the coordinator sends the result to every member.",
          "code": "Properties props = new Properties();\nprops.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG, \"localhost:9092\");\nprops.put(ConsumerConfig.GROUP_ID_CONFIG, \"billing-service\");\nprops.put(ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG, StringDeserializer.class.getName());\nprops.put(ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG, StringDeserializer.class.getName());\n\ntry (KafkaConsumer<String, String> consumer = new KafkaConsumer<>(props)) {\n    consumer.subscribe(List.of(\"orders\"));\n    // The group assignor decides which of the 6 order partitions this\n    // consumer owns. It may own 2 partitions, 0 partitions or all 6\n    // depending on how many consumers share the group.\n}",
          "type": "topic"
        },
        {
          "title": "Group coordinator and rebalancing",
          "notes": "One broker acts as the group coordinator for a consumer group. It manages membership and heartbeats, detects failed consumers, stores committed offsets in the internal __consumer_offsets topic, and delivers the partition assignment to every member. Redistributing partitions when consumers join, leave, crash or change their subscription is called rebalancing. In the classic protocol, the coordinator elects a group leader; the leader computes the assignment with the configured partition assignor and returns it to the coordinator, which sends it to all members. With eager rebalancing, consumers stop consuming while partitions move; the cooperative sticky assignor revokes only the partitions that need to move. A partition is assigned to at most one member of a group at a time, so the coordinator must revoke it from the old owner before the new owner consumes.",
          "code": "Consumer group: billing-service\n  coordinator: one broker (manages membership, heartbeats, offsets)\n  members:     consumer-1, consumer-2, consumer-3\n  partitions:  orders-0 ... orders-5\n\nconsumer-3 crashes -> heartbeat/session timeout expires\n  coordinator triggers a rebalance\n  orders partitions are redistributed between consumer-1 and consumer-2\n  consumer-3 must lose ownership before another member can consume each partition\n\nKey settings:\n  group.id                        billing-service\n  session.timeout.ms              detect a crashed or silent member\n  heartbeat.interval.ms           how often members heartbeat to the coordinator\n  max.poll.interval.ms            remove a member that stops polling too long\n  partition.assignment.strategy   RangeAssignor, CooperativeStickyAssignor",
          "type": "topic"
        },
        {
          "title": "Read the partition from each record",
          "notes": "Every consumed record carries its topic, partition and offset. In the plain client use ConsumerRecord.partition() and offset(). In Spring Kafka inject ConsumerRecord or use the KafkaHeaders.RECEIVED_PARTITION header. Logging both partition and key makes it obvious whether all events for one order are arriving in order on one partition.",
          "code": "ConsumerRecords<String, String> records = consumer.poll(Duration.ofMillis(500));\nfor (ConsumerRecord<String, String> record : records) {\n    log.info(\"topic={} partition={} offset={} key={} value={}\",\n        record.topic(), record.partition(), record.offset(),\n        record.key(), record.value());\n}\n\n// Spring Kafka listener\n@KafkaListener(topics = \"orders\", groupId = \"billing-service\")\npublic void onOrder(ConsumerRecord<String, String> record) {\n    int partition = record.partition();\n    long offset = record.offset();\n    String orderId = record.key();\n    // handle event\n}",
          "type": "topic"
        },
        {
          "title": "Offsets, seeking, and manual assignment",
          "notes": "Consumers track position per partition and commit offsets per group.id + topic + partition. With a committed offset, a restarted consumer resumes after the last committed record; auto.offset.reset=earliest or latest only applies when no valid committed offset exists. Use seek() to move within an assigned partition. Manual assign() bypasses consumer group management entirely: the consumer reads exactly the partitions you name, and other consumers can read them too unless your code coordinates ownership.",
          "code": "// Normal group subscription: assignment and rebalancing are automatic.\nconsumer.subscribe(List.of(\"orders\"));\n\n// Rewind one assigned partition to the beginning (after assignment exists).\nTopicPartition tp = new TopicPartition(\"orders\", 2);\nconsumer.assign(List.of(tp));\nconsumer.seek(tp, 0L);\n\n// Or seek after subscribe() once the partition is assigned to this consumer:\n// consumer.seek(tp, 0L);",
          "type": "topic"
        },
        {
          "title": "Parallelism, idle consumers, and rebalances",
          "notes": "Partition count caps consumer parallelism within a single consumer group: with 6 partitions and 8 consumers in one group, at most 6 consumers receive partitions and 2 sit idle. With 6 partitions and 3 consumers, each normally gets 2. Separate consumer groups each receive the full stream independently and keep separate committed offsets. When members join, leave or crash, the group rebalances and partitions can move, so design handlers for duplicate work and commit after processing.",
          "code": "6 partitions, one group:\n  3 consumers -> about 2 partitions each\n  6 consumers -> 1 partition each\n  8 consumers -> 6 active, 2 idle\n\nDifferent groups:\n  billing-service  -> reads all 6 partitions with its own offsets\n  analytics-service -> reads all 6 partitions with its own offsets\n\n// Spring Kafka default concurrency in a listener container:\n// concurrency = 3 starts 3 consumer threads in the group (up to 6 useful here).\n// partition.assignment.strategy (Kafka 4.0 default):\n// [RangeAssignor, CooperativeStickyAssignor]",
          "type": "topic"
        }
      ],
      "sources": [
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html",
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/consumer/ConsumerRecord.html",
        "https://github.com/apache/kafka/blob/4.0/clients/src/main/java/org/apache/kafka/clients/consumer/ConsumerConfig.java"
      ]
    },
    {
      "version": "Ordering and pitfalls",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Ordering guarantees with keys",
          "notes": "Kafka guarantees record order within a partition. With a stable key and an unchanged partition count, all events for one order go to the same partition and are consumed in append order within that partition. Kafka does not provide a business ordering guarantee across different keys: records that happen to share a partition sit in append order, but independent keys may also be split across partitions. On the producer, enable idempotence and acks=all so retries do not silently reorder records.",
          "code": "Guaranteed:\n  order-42: OrderPlaced -> OrderPaid -> OrderShipped\n  (same key -> same partition -> increasing offsets)\n\nNot guaranteed:\n  order-42 and order-99 are independent keys; do not rely on\n  one being processed before the other across partitions.\n\nProducer settings for safer retries/order:\n  acks=all\n  enable.idempotence=true\n  retries=Integer.MAX_VALUE (bounded by delivery.timeout.ms)",
          "type": "topic"
        },
        {
          "title": "Partition changes and hash collisions",
          "notes": "Adding partitions changes the modulo for every key, so a key can move to a new partition after a topic expansion. Existing records stay in the old partition, which means consumers can temporarily see older events for that key in one partition and newer events in another. Hash collisions are normal and harmless: two different keys can map to the same partition. A collision only means they share throughput and ordering lanes, not that their data is mixed.",
          "code": "Before expansion: 6 partitions\n  order-42 -> partition 3   (old events here)\n\nAfter expansion: 12 partitions\n  order-42 -> partition 9   (new events here)\n\nConsumers now read order-42 from partition 3 and partition 9,\nso cross-partition ordering for order-42 is broken during/after the change.\n\nSafe options:\n  - plan partition count up front\n  - drain/replay or dual-read during a planned migration\n  - treat partition count as fixed for key-ordered topics",
          "type": "topic"
        },
        {
          "title": "Common mistakes",
          "notes": "Most interview and production bugs come from confusing what the broker does with what the client does. The broker does not route by key; the producer partitioner does. A new random key per event destroys ordering. Changing the key serializer or key value for the same entity changes its partition. Null keys use sticky batching, not per-entity ordering. More consumers than partitions do not increase parallelism. Manually calling assign() skips group coordination.",
          "code": "Mistake                              Fix\n-----------------------------------  ------------------------------------------\nUUID per event as key                use orderId/userId as the key\n\"42\" for one producer, 42 for another serialize keys identically everywhere\nexpecting global topic ordering      order only within a partition\nnull key and expecting order         always send the entity key\nadding partitions casually           plan partition count before relying on keys\n8 consumers for 6 partitions         expect 2 idle; add partitions first if needed\nchanging partitioner on live topic   re-key/replay or accept new routing\nbroker routes by key                 producer picks partition from metadata",
          "type": "topic"
        },
        {
          "title": "End-to-end walkthrough: orders",
          "notes": "Put the whole flow together. A producer creates orders with 6 partitions and sends key order-42. The producer hashes the serialized key, selects one partition, and sends to that partition's leader. Billing consumers in group billing-service subscribe; Kafka assigns the partitions, and the consumer that owns order-42's partition reads it and sees partition and offset on each record. If you scale billing to 8 consumers, 2 remain idle; if you add partitions, order-42 may move.",
          "code": "1. Provision topic:\n   orders, 6 partitions, replication factor 3\n\n2. Produce:\n   new ProducerRecord<>(\"orders\", \"order-42\", payload)\n   key bytes -> murmur2 -> positive -> % 6 -> partition 3 (example)\n   producer sends ProduceRequest to leader of orders-3\n\n3. Consume:\n   group billing-service subscribes to \"orders\"\n   group protocol assigns partitions 0..5 across members\n   one member owns partition 3 and receives order-42\n\n4. Inspect:\n   record.partition() == 3\n   record.offset() == next offset in partition 3\n   committed offset keyed by (billing-service, orders, 3)\n\n5. Interview answer:\n   \"Partitions are created with the topic. The producer serializes\n    the key, hashes it with murmur2 modulo partition count, and sends\n    to that partition's leader; the broker stores it there. Consumers\n    subscribe with a group id, Kafka assigns partitions to group\n    members, and each ConsumerRecord reports its partition and offset.\"",
          "type": "topic"
        }
      ],
      "sources": [
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html",
        "https://kafka.apache.org/40/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html",
        "https://github.com/apache/kafka/blob/4.0/clients/src/main/java/org/apache/kafka/clients/producer/internals/BuiltInPartitioner.java"
      ]
    }
  ]
};
