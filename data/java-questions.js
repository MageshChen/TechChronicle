// Practice questions written by Claude (not candidate-reported)
(() => {
const add=(key,name,rows)=>DATA.interviews.questionSets.push({key,name,questions:rows.map(([question,answer,code])=>({question,answer:code?answer+'\n\n'+code:answer}))});
add('java-core','Java core and OOP (by Claude)',[
['JDK vs JRE vs JVM?','The JVM runs bytecode. The JRE is the JVM plus core libraries. The JDK adds the compiler and tools.'],
['Why is Java called platform independent?','javac produces bytecode that any JVM can run. The JVM itself is platform specific.'],
['== vs equals()?','== compares primitive values or references. equals() compares logical equality when the class overrides it.'],
['What is the equals/hashCode contract?','Equal objects must have equal hash codes. Unequal objects may share one. Break it and HashMap lookups fail.'],
['Abstract class vs interface?','A class extends one abstract class, which can hold state and constructors. It can implement many interfaces, which have no instance state.'],
['Overloading vs overriding?','Overloading: same name, different parameters, chosen at compile time. Overriding: a subclass replaces a method, chosen at run time.'],
['Can static methods be overridden?','No. A subclass static method with the same signature hides it, and the call is resolved by the declared type.'],
['What does final mean on a variable, method and class?','The variable cannot be reassigned, the method cannot be overridden, the class cannot be extended. A final reference can still point to a mutable object.'],
['How do you make a class immutable?','Make it final, fields private and final, no setters, and copy mutable values on the way in and out.'],
['What is a record?','A concise data carrier with a constructor, accessors, equals, hashCode and toString generated. Its fields are final, but referenced objects can be mutable.'],
['What is a sealed class?','A class or interface that lists which types may extend it, so a switch over them can be checked as exhaustive.'],
['Is Java pass by value or by reference?','Always by value. For objects the value copied is the reference, so mutation is visible to the caller but reassignment is not.']]);
add('java-collections','Java collections and streams (by Claude)',[
['ArrayList vs LinkedList?','ArrayList has O(1) index access and amortised O(1) append. LinkedList has O(n) index access and cheap insert at a known node. ArrayList is usually faster.'],
['HashSet vs LinkedHashSet vs TreeSet?','No order; insertion order; sorted order with O(log n) operations.'],
['Fail-fast vs weakly consistent iterators?','ArrayList and HashMap iterators throw ConcurrentModificationException on a best-effort basis. Concurrent collections iterate safely and may or may not show later changes.'],
['Comparable vs Comparator?','Comparable defines the natural order inside the class. Comparator defines other orders outside it.'],
['Why should HashMap keys be immutable?','If a field used in hashCode changes, the entry sits in the wrong bucket and cannot be found.'],
['map() vs flatMap()?','map turns each element into one value. flatMap turns each into a stream and flattens the results.'],
['Intermediate vs terminal operations?','Intermediate ones such as filter are lazy. A terminal one such as collect runs the pipeline.'],
['When should you avoid parallel streams?','With small data, blocking I/O, shared mutable state or order-dependent work. They share the common fork-join pool.']]);
add('java-runtime','Java exceptions, concurrency and JVM (by Claude)',[
['Checked vs unchecked exceptions?','Checked ones must be caught or declared. RuntimeException and Error subclasses need neither.'],
['What does try-with-resources do?','Closes AutoCloseable resources in reverse order and keeps close failures as suppressed exceptions.'],
['synchronized vs ReentrantLock?','synchronized releases automatically. ReentrantLock adds tryLock, timeouts, interruptible locking and fairness, and must be unlocked in finally.'],
['What does volatile guarantee?','Visibility and ordering of reads and writes, not atomicity of compound operations such as count++.'],
['What causes deadlock and how do you prevent it?','Threads waiting on each other’s locks in a cycle. Use one lock order, or tryLock with a timeout.'],
['What are virtual threads?','Lightweight JVM-scheduled threads, final since Java 21. They suit blocking I/O and do not speed up CPU-bound work.'],
['Heap vs stack?','The heap holds objects and is shared. Each thread has its own stack of method frames and local variables.'],
['How can Java leak memory?','Objects stay reachable when no longer needed: unbounded caches, static collections, unremoved listeners or ThreadLocals.'],
['What is G1 GC?','A region-based, generational collector that aims to meet a pause-time target by collecting the most garbage-filled regions first.'],
['What is class loading delegation?','A loader asks its parent first, so core classes are not replaced by application copies.']]);
add('java-coding','Java coding questions (by Claude)',[
['Reverse a string without reverse().','Swap from both ends. O(n) time, O(n) space.','static String rev(String s){\n  char[] c=s.toCharArray();\n  for(int i=0,j=c.length-1;i<j;i++,j--){char t=c[i];c[i]=c[j];c[j]=t;}\n  return new String(c);\n}'],
['Find the first non-repeating character.','Count in insertion order. O(n).','static Character first(String s){\n  var m=new java.util.LinkedHashMap<Character,Integer>();\n  for(char c:s.toCharArray()) m.merge(c,1,Integer::sum);\n  return m.entrySet().stream().filter(e->e.getValue()==1)\n    .map(java.util.Map.Entry::getKey).findFirst().orElse(null);\n}'],
['Two Sum: indices of two numbers adding to a target.','Remember seen values in a map. O(n).','static int[] twoSum(int[] a,int t){\n  var seen=new java.util.HashMap<Integer,Integer>();\n  for(int i=0;i<a.length;i++){\n    Integer j=seen.get(t-a[i]);\n    if(j!=null) return new int[]{j,i};\n    seen.put(a[i],i);\n  }\n  return new int[0];\n}'],
['Check for balanced brackets.','Push the expected closer. O(n).','static boolean valid(String s){\n  var st=new java.util.ArrayDeque<Character>();\n  for(char c:s.toCharArray()){\n    if(c==\'(\') st.push(\')\');\n    else if(c==\'[\') st.push(\']\');\n    else if(c==\'{\') st.push(\'}\');\n    else if(st.isEmpty()||st.pop()!=c) return false;\n  }\n  return st.isEmpty();\n}'],
['Binary search in a sorted array.','Halve the range. O(log n).','static int find(int[] a,int x){\n  int lo=0,hi=a.length-1;\n  while(lo<=hi){\n    int mid=(lo+hi)>>>1;\n    if(a[mid]<x) lo=mid+1;\n    else if(a[mid]>x) hi=mid-1;\n    else return mid;\n  }\n  return -1;\n}'],
['Reverse a singly linked list.','Redirect each next pointer. O(n) time, O(1) space.','static class Node{int v;Node next;}\nstatic Node reverse(Node h){\n  Node prev=null;\n  while(h!=null){Node n=h.next;h.next=prev;prev=h;h=n;}\n  return prev;\n}'],
['Maximum subarray sum.','Kadane’s algorithm, for a non-empty array. O(n).','static int maxSum(int[] a){\n  int cur=a[0],best=a[0];\n  for(int i=1;i<a.length;i++){\n    cur=Math.max(a[i],cur+a[i]);\n    best=Math.max(best,cur);\n  }\n  return best;\n}'],
['Count word frequency with streams.','Group by word and count. O(n).','static java.util.Map<String,Long> freq(String s){\n  return java.util.Arrays.stream(s.toLowerCase().split("\\\\W+"))\n    .filter(w->!w.isEmpty())\n    .collect(java.util.stream.Collectors.groupingBy(w->w,\n      java.util.stream.Collectors.counting()));\n}'],
['Write a thread-safe lazy singleton.','The holder class is initialised only on first use.','static class Config{\n  private Config(){}\n  private static class Holder{static final Config I=new Config();}\n  static Config get(){return Holder.I;}\n}'],
['Implement an LRU cache.','LinkedHashMap in access order; not thread-safe. O(1) average.','static class Lru<K,V> extends java.util.LinkedHashMap<K,V>{\n  private final int cap;\n  Lru(int cap){super(16,0.75f,true);this.cap=cap;}\n  @Override protected boolean removeEldestEntry(java.util.Map.Entry<K,V> e){\n    return size()>cap;\n  }\n}']]);
})();
