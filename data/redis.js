window.DATA = window.DATA || {};
DATA.redis = {
  "name": "Redis",
  "releases": [
    {
      "version": "1.0",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Lists",
          "notes": "LPUSH prepends an element to a list, creating the list if it does not exist.",
          "code": "LPUSH queue first\nLRANGE queue 0 -1",
          "type": "added",
          "topics": [
            "Lists"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/commands/lpush/"
      ],
      "versionOrder": 1
    },
    {
      "version": "1.2",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "RESP preview",
          "notes": "The first Redis serialization protocol was available as an option in 1.2.",
          "code": "",
          "type": "added",
          "topics": [
            "RESP preview"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/reference/protocol-spec/"
      ],
      "versionOrder": 2
    },
    {
      "version": "2.0",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "RESP2",
          "notes": "The revised protocol became the standard for Redis clients.",
          "code": "",
          "type": "added",
          "topics": [
            "RESP2"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/reference/protocol-spec/"
      ],
      "versionOrder": 3
    },
    {
      "version": "2.2",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Sorted-set ranges",
          "notes": "ZREVRANGEBYSCORE returns members in descending score order within a range.",
          "code": "ZADD scores 10 apple\nZREVRANGEBYSCORE scores 20 0",
          "type": "added",
          "topics": [
            "Sorted-set ranges"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/commands/zrevrangebyscore/"
      ],
      "versionOrder": 4
    },
    {
      "version": "2.4",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "CLI inspection",
          "notes": "The 2.4 maintenance series backported redis-cli inspection options including --bigkeys in 2.4.11.",
          "code": "",
          "type": "added",
          "topics": [
            "CLI inspection"
          ]
        }
      ],
      "sources": [
        "https://raw.githubusercontent.com/redis/redis/2.4/00-RELEASENOTES"
      ],
      "versionOrder": 5
    },
    {
      "version": "2.6",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Lua scripting",
          "notes": "EVAL runs a Lua script on the server with explicit key and argument lists.",
          "code": "EVAL \"return ARGV[1]\" 0 hello",
          "type": "added",
          "topics": [
            "Lua scripting"
          ]
        },
        {
          "title": "Bit operations",
          "notes": "BITOP combines string values using bitwise operations.",
          "code": "SET a A\nSET b B\nBITOP OR result a b",
          "type": "added",
          "topics": [
            "Bit operations"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/commands/eval/"
      ],
      "versionOrder": 6
    },
    {
      "version": "2.8",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Incremental iteration",
          "notes": "SCAN traverses key names using a cursor. Continue until the returned cursor is zero.",
          "code": "SCAN 0 COUNT 10",
          "type": "added",
          "topics": [
            "Incremental iteration"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/commands/scan/"
      ],
      "versionOrder": 7
    },
    {
      "version": "3.0",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Redis Cluster",
          "notes": "Cluster support distributes key slots across multiple Redis nodes.",
          "code": "",
          "type": "added",
          "topics": [
            "Redis Cluster"
          ]
        }
      ],
      "sources": [
        "https://raw.githubusercontent.com/redis/redis/3.0/00-RELEASENOTES"
      ],
      "versionOrder": 8
    },
    {
      "version": "3.2",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Geospatial data",
          "notes": "GEOADD stores longitude and latitude points in a sorted set for spatial queries.",
          "code": "GEOADD places 13.361389 38.115556 Palermo",
          "type": "added",
          "topics": [
            "Geospatial data"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/commands/geoadd/"
      ],
      "versionOrder": 9
    },
    {
      "version": "4.0",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Modules",
          "notes": "Modules extend Redis with additional data types and commands.",
          "code": "",
          "type": "added",
          "topics": [
            "Modules"
          ]
        },
        {
          "title": "Asynchronous deletion",
          "notes": "UNLINK removes keys and reclaims their memory asynchronously.",
          "code": "SET sample value\nUNLINK sample",
          "type": "added",
          "topics": [
            "Asynchronous deletion"
          ]
        },
        {
          "title": "LFU eviction",
          "notes": "A least-frequently-used eviction policy became available.",
          "code": "",
          "type": "changed",
          "topics": [
            "LFU eviction"
          ]
        }
      ],
      "sources": [
        "https://redis.io/blog/redis-4-0-availability-redis-enterprise/"
      ],
      "versionOrder": 10
    },
    {
      "version": "5.0",
      "versionOrder": 11,
      "date": "unknown",
      "releaseMonth": "2018-10",
      "lts": false,
      "changes": [
        {
          "title": "Streams",
          "notes": "Streams provide an append-only data structure with consumer groups.",
          "code": "",
          "type": "added",
          "topics": [
            "Streams"
          ]
        }
      ],
      "sources": [
        "https://redis.io/blog/redis-5-0-0-ga/"
      ]
    },
    {
      "version": "6.0",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "RESP3",
          "notes": "Redis 6 introduced opt-in RESP3 support and the HELLO handshake.",
          "code": "HELLO 3",
          "type": "added",
          "topics": [
            "RESP3"
          ]
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/reference/protocol-spec/"
      ],
      "versionOrder": 12
    },
    {
      "version": "6.2",
      "date": "unknown",
      "releaseMonth": "2021-03",
      "lts": false,
      "changes": [
        {
          "title": "Stream claims",
          "notes": "XAUTOCLAIM transfers ownership of pending stream messages to another consumer.",
          "code": "",
          "type": "added",
          "topics": [
            "Stream claims"
          ]
        },
        {
          "title": "List moves",
          "notes": "LMOVE moves an element between list ends.",
          "code": "LPUSH a one\nLMOVE a b RIGHT LEFT",
          "type": "added",
          "topics": [
            "List moves"
          ]
        }
      ],
      "sources": [
        "https://redis.io/blog/redis-6-2-the-community-edition-is-now-available/"
      ],
      "versionOrder": 13
    },
    {
      "version": "7.0",
      "versionOrder": 14,
      "date": "unknown",
      "releaseMonth": "2022-04",
      "lts": false,
      "changes": [
        {
          "title": "Functions",
          "notes": "Redis Functions allow named server-side functions to be loaded as libraries.",
          "code": "",
          "type": "added",
          "topics": [
            "Functions"
          ]
        }
      ],
      "sources": [
        "https://redis.io/blog/redis-7-0-ga/"
      ]
    },
    {
      "version": "8.0",
      "versionOrder": 15,
      "date": "unknown",
      "releaseMonth": "2025-05",
      "lts": false,
      "changes": [
        {
          "title": "Additional data structures",
          "notes": "Redis 8 incorporates capabilities including JSON and time series, along with probabilistic structures.",
          "code": "",
          "type": "added",
          "topics": [
            "Additional data structures"
          ]
        },
        {
          "title": "Vector sets",
          "notes": "Vector sets were introduced as a beta data structure.",
          "code": "",
          "type": "preview",
          "topics": [
            "Vector sets"
          ]
        }
      ],
      "sources": [
        "https://redis.io/blog/redis-8-ga/"
      ]
    },
    {
      "version": "8.12.2",
      "versionOrder": 16,
      "date": "2026-12-08",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Security fixes across ACL, Sentinel, and scripting",
          "notes": "This security release fixes cross-user Lua debugger access, unsafe Sentinel configuration writing, authorization-state handling, and a crash from deeply nested Vector Set query JSON.",
          "code": "",
          "type": "fixed",
          "topics": ["security", "ACL", "Sentinel", "Lua"]
        }
      ],
      "sources": [
        "https://github.com/redis/redis/releases/tag/8.12.2"
      ]
    }
  ]
};
