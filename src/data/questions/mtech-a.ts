import type { SeedModule } from "./types"

export const modules: SeedModule[] = [
  {
    slug: "mtech-advanced-programming",
    title: "Advanced Programming",
    description: "Concurrency, memory models, language internals and performance engineering.",
    questions: [
      {
        text: "Two threads concurrently call get() on the following Java helper for the first time. Which outcome is possible?\n\nstatic Config instance;\nstatic Config get() {\n  if (instance == null) instance = new Config();\n  return instance;\n}",
        options: [
          "Both threads block, because reading a static field acquires the class lock",
          "Both threads see instance == null, each constructs its own Config, and callers can end up holding two different objects",
          "The code fails to compile because instance is not declared volatile",
          "One thread always waits for the other, since writes to static fields are atomic",
        ],
        correct: 1,
        explanation:
          "The null check and the assignment are separate steps with no synchronisation, so both threads can pass the check before either assigns. Each then constructs and publishes its own Config, and different callers can hold different objects, silently breaking the singleton invariant. Plain static field access takes no lock and the code compiles fine; the failure is a check-then-act race, not a syntax, blocking or atomicity problem.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A funds-transfer service locks the source account and then the destination account. Thread T1 runs a transfer A -> B while thread T2 runs B -> A at the same moment. Which change removes the possibility of circular wait without serialising all transfers behind a single global lock?",
        options: [
          "Acquire the account with the larger balance first in every transfer",
          "Acquire the source lock first but skip the destination lock whenever the two accounts differ",
          "Acquire both account locks in ascending account-ID order in every transfer, regardless of direction",
          "Rely on wrapping each transfer in a database transaction at the default isolation level",
        ],
        correct: 2,
        explanation:
          "Deadlock requires a circular wait, and one global total order on lock acquisition (ascending account ID, regardless of transfer direction) makes a cycle impossible: T1 and T2 both try to take A first, so one simply waits. Balance-based ordering is not a stable total order because balances change, so two threads can still take the same pair of locks in opposite orders. Skipping the destination lock breaks the transfer's atomicity, and ordinary database transactions acquire row locks in statement order and can still deadlock.",
        difficulty: "ADVANCED",
      },
      {
        text: "A counting semaphore is initialised to 1 and used to guard a critical section: every thread calls wait() before the section and post() after it. Compared with a mutex, what makes this usage unsafe?",
        options: [
          "A semaphore has no ownership: any thread can post(), so a stray or duplicate post raises the count and lets two threads occupy the section at once",
          "wait() spins instead of blocking, so a semaphore burns CPU while the critical section runs",
          "A semaphore initialised to 1 can be waited on only once during its lifetime",
          "Semaphores live only in user space and therefore cannot protect a section shared by threads",
        ],
        correct: 0,
        explanation:
          "Mutual exclusion by mutex relies on ownership: the lock is released only by the thread that acquired it, so misuse surfaces immediately. A semaphore has no ownership, so a thread that never waited (or one that posts twice) can raise the count above 1 and admit a second thread into the 'critical' section. wait() genuinely blocks, a counting semaphore can be waited on many times, and semaphores can be kernel objects shared across processes.",
        difficulty: "ADVANCED",
      },
      {
        text: "A lock-free stack stores its head in an atomic variable. Thread T1 reads head == A and remembers A.next == B, then is preempted. Other threads pop A, pop B, and later push A again after the node is recycled; A.next now points elsewhere. T1 resumes and performs CAS(head, A, B). What is this failure and its consequence?",
        options: [
          "A lost update: the CAS fails silently and the stack push is skipped",
          "The ABA problem: the CAS succeeds although the list changed under T1, and installing the freed node B as head corrupts the stack",
          "A livelock: T1 retries the CAS forever because A is stale",
          "A priority inversion: T1 was preempted by threads holding the stack lock",
        ],
        correct: 1,
        explanation:
          "This is the classic ABA problem: CAS compares only values, and head == A again does not mean the stack is unchanged. T1's CAS succeeds and sets head to B, which was popped and possibly recycled in the interim, so the stack loses nodes or dereferences freed memory. The CAS does not fail (which is exactly why it is dangerous) and no retry loop exists, so lost update and livelock are wrong; there is no lock, so priority inversion cannot apply. Tagged pointers with generation counts, hazard pointers or epoch-based reclamation are the standard defences.",
        difficulty: "ADVANCED",
      },
      {
        text: "Consider this Java lazy initialisation, where s is NOT volatile:\n\nstatic Singleton s;\nstatic Singleton get() {\n  if (s == null) synchronized (Singleton.class) {\n    if (s == null) s = new Singleton();\n  }\n  return s;\n}\n\nWhich reordering breaks the fast path?",
        options: [
          "Two threads can be inside the synchronized block at once and construct two Singletons",
          "The null check on the fast path is not an atomic read, so it can throw",
          "The JIT may delete the second null check, causing an infinite construction loop",
          "The store to s can become visible before the constructor's field stores, so a fast-path reader can return a reference to a partially constructed object",
        ],
        correct: 3,
        explanation:
          "s = new Singleton() expands into allocation, the constructor's field stores, and the reference store, and the Java memory model permits the reference store to be observed before the constructor's stores complete. A thread on the unsynchronised fast path can then see a non-null s and return a half-built object; declaring s volatile orders the publication write after the constructor and the fast-path read before subsequent field reads. The synchronized block does prevent double construction, reference reads are atomic, and no infinite loop arises - the bug is visibility, not mutual exclusion.",
        difficulty: "EXPERT",
      },
      {
        text: "What is the output of this JavaScript program, printed in order?\n\nconsole.log('1');\nPromise.resolve().then(() => console.log('2'));\nsetTimeout(() => console.log('3'), 0);\n(async () => { console.log('4'); await null; console.log('5'); })();\nconsole.log('6');",
        options: [
          "1 4 6 2 5 3",
          "1 4 6 3 2 5",
          "1 4 2 5 6 3",
          "1 4 6 2 3 5",
        ],
        correct: 0,
        explanation:
          "The synchronous part prints 1, then 4 (the async body runs to the first await), then 6; meanwhile the .then callback was queued as a microtask when it was registered, and the await suspended and queued its continuation as a later microtask. When the stack empties, the whole microtask queue drains in FIFO order before any macrotask, so 2 and 5 print before the 0 ms timer callback prints 3, giving 1 4 6 2 5 3. Option 3 wrongly treats the await continuation as a macrotask, option 2 wrongly drains microtasks as soon as the async function suspends, and option 1 wrongly runs the timer before pending microtasks.",
        difficulty: "ADVANCED",
      },
      {
        text: "A Python 3 service processes images with four threads of pure-Python pixel loops on a four-core machine. Total CPU use stays near one core and wall-clock time barely improves over a single thread. What is the most accurate explanation and remedy?",
        options: [
          "The threading module schedules user-level green threads pinned to one core, so only processes can use more cores",
          "The threads deadlock on the shared pixel buffer, and finer-grained locking would restore the speedup",
          "The global interpreter lock lets only one thread execute Python bytecode at a time, so CPU-bound threads serialise; multiprocessing or C extensions that release the GIL are the remedy",
          "Interpreted bytecode cannot execute on multiple cores under any threading model, so the loops must be rewritten in a compiled language",
        ],
        correct: 2,
        explanation:
          "CPython threads are real OS threads, but the GIL allows only one thread to hold it and run Python bytecode at a time, with forced switches every few milliseconds. Four CPU-bound Python threads therefore serialise onto one effective core regardless of the machine's core count, matching the observation. The remedy is multiple processes (each with its own interpreter and GIL) or native extensions such as NumPy that release the GIL during computation; the green-thread, deadlock and must-rewrite claims are factually wrong.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "An int32 matrix a[8192][8192] is summed two ways with j as the inner loop index: row-major reads a[i][j], column-major reads a[j][i]. Cache lines are 64 bytes. Ignoring prefetching, how many times more distinct cache lines does the column-major inner loop touch over 1024 consecutive accesses, compared with row-major?",
        options: [
          "4",
          "16",
          "512",
          "1024",
        ],
        correct: 1,
        explanation:
          "A 64-byte line holds 16 four-byte ints, so 1024 sequential row-major accesses span 1024 * 4 = 4096 bytes, which is 4096 / 64 = 64 distinct lines. Column-major accesses are 8192 * 4 = 32768 bytes apart, so each of the 1024 accesses lands in a different line, giving 1024 distinct lines. The ratio is 1024 / 64 = 16; 512 is merely the stride expressed in lines (32768 / 64), and 1024 is the raw line count of the column walk, not the ratio.",
        difficulty: "ADVANCED",
      },
      {
        text: "A generational garbage collector is about to run a minor (young-generation) collection. Which mechanism lets it find pointers from old-generation objects into the young generation without scanning the entire old generation?",
        options: [
          "A write barrier records pointer stores into old objects, marking the containing cards in a remembered set (typically a card table), and the minor collector scans only those cards plus stacks, registers and globals",
          "Young objects register themselves with the collector whenever an old object references them",
          "Every old object is treated as a root, forcing a full old-generation scan on each minor collection",
          "The collector scans only the objects allocated since the previous minor collection",
        ],
        correct: 0,
        explanation:
          "Minor collections are fast only if the root set is small, so the runtime installs a write barrier: a store of a pointer into an old object marks the containing card (commonly 512 bytes) in a card table or adds the slot to a remembered set. The young collection then uses the stacks, registers and globals plus exactly those recorded cards as its roots, never traversing the whole old generation. No young-side registration exists, treating all old objects as roots defeats the purpose, and 'recently allocated' does not identify which old objects point into the nursery.",
        difficulty: "EXPERT",
      },
      {
        text: "std::vector<std::string> v holds 700 elements. v.push_back(x) triggers a growth reallocation, and while copying one of the existing strings the copy constructor throws. What does the C++ standard guarantee about v?",
        options: [
          "Nothing: letting an exception escape push_back is undefined behaviour",
          "Only the basic guarantee: v is left in a valid but unspecified state, possibly having lost elements",
          "v keeps the new capacity, the new element is absent, and the already-copied strings remain in the new buffer",
          "The strong guarantee: the call has no effect and v is exactly as before, because the implementation fills a fresh buffer and switches pointers only on success",
        ],
        correct: 3,
        explanation:
          "For a CopyInsertable element type such as std::string, push_back offers the strong exception guarantee: if an exception escapes, there are no effects. During growth the implementation first copies the 700 strings into a new buffer; if a copy throws, it destroys the partial new buffer and rethrows, leaving the untouched original vector in place, and swaps pointers only on full success. The valid-but-unspecified promise belongs to operations like sort and erase, and an exception escaping here is well-defined, never undefined behaviour.",
        difficulty: "EXPERT",
      },
    ],
  },
  {
    slug: "mtech-advanced-dsa",
    title: "Advanced DSA and Algorithms",
    description: "Amortised analysis, graph algorithms, dynamic programming and algorithm paradigms.",
    questions: [
      {
        text: "A divide-and-conquer algorithm makes 3 recursive calls on subproblems of size n/2 and does Theta(n) work to combine results. What is its asymptotic running time?",
        options: [
          "Theta(n log n)",
          "Theta(n^2)",
          "Theta(n^(log_2 3))",
          "Theta(n^(log_3 2))",
        ],
        correct: 2,
        explanation:
          "Here a = 3 and b = 2, so the recursive work dominates at n^(log_b a) = n^(log_2 3), which is about n^1.585. Since the combining term f(n) = Theta(n) is polynomially smaller (Master theorem case 1), T(n) = Theta(n^(log_2 3)). Theta(n log n) would require f(n) to match n^(log_2 3) (case 2), and n^(log_3 2) is about n^0.63, which inverts the roles of a and b.",
        difficulty: "ADVANCED",
      },
      {
        text: "A dynamic array starts with capacity 1 and doubles whenever a push finds it full. After exactly 1000 pushes, how many element copies have been performed in total across all resizes?",
        options: [
          "1023",
          "1000",
          "1999",
          "2047",
        ],
        correct: 0,
        explanation:
          "Resizes happen when push number 2, 3, 5, 9, 17, 33, 65, 129, 257 or 513 finds the array full, growing capacity 1 -> 2 -> 4 -> ... -> 1024, and the copies performed are 1 + 2 + 4 + ... + 512 = 1023. Capacity 1024 already accommodates 1000 elements, so no further doubling occurs; 2047 adds a resize that never happens, and 1999 confuses copies with pushes. Amortised over 1000 pushes this is barely more than one copy per push, i.e. O(1) amortised per push.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "Dijkstra's algorithm (binary-heap version) runs from source s on a directed graph whose weights are all non-negative except one edge of weight -2; the graph contains no negative cycle. Which statement is accurate?",
        options: [
          "The algorithm can fail to terminate, because relaxation with a negative edge is unbounded",
          "It terminates, but it can settle a vertex with a distance strictly larger than the true shortest-path distance",
          "It returns correct distances for every vertex, since the negative edge creates no negative cycle",
          "It returns distances that can be smaller than the true shortest-path distances",
        ],
        correct: 1,
        explanation:
          "Dijkstra's correctness proof needs non-negative weights: when a vertex is extracted from the heap, no later relaxation can improve it. With a negative edge (u, v), a shorter route to v can be discovered after v was already settled, and settled vertices are never revisited, so v keeps a stale, too-large distance. The loop structure is unchanged, so termination is not at risk; 'correct whenever no negative cycle exists' is Bellman-Ford's guarantee, not Dijkstra's, and every distance Dijkstra records is the length of a real path, so it never underestimates.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A connected graph is dense, with E = Theta(V^2). Which implementation computes a minimum spanning tree asymptotically fastest?",
        options: [
          "Kruskal with union by rank and path compression, at Theta(E alpha(V)) overall",
          "Kruskal with a comparison sort: Theta(E log E) = Theta(V^2 log V), which beats Prim with a Fibonacci heap at O(E + V log V) = O(V^2)",
          "Prim with a binary heap: O(E log V) = Theta(V^2 log V), strictly faster than Kruskal's Theta(E log E)",
          "Prim with a Fibonacci heap: O(E + V log V) = O(V^2), beating Kruskal's Theta(E log E) = Theta(V^2 log V)",
        ],
        correct: 3,
        explanation:
          "Prim with a Fibonacci heap runs in O(E + V log V): each decrease-key is O(1) amortised and each of the V extract-min operations costs O(log V), giving Theta(V^2) for dense graphs. Kruskal must sort all E edges, costing Theta(E log E) = Theta(V^2 log V); its union-find work is nearly linear but the sort dominates, so the first option drops the sort entirely. Prim with a binary heap is O(E log V), the same class as Kruskal rather than strictly faster, and the second option simply reverses the comparison.",
        difficulty: "ADVANCED",
      },
      {
        text: "A DAG has vertices A, B, C, D, E, F and edges A->B, A->C, B->D, C->D, D->E, D->F. How many distinct valid topological orderings does it have?",
        options: [
          "4",
          "2",
          "6",
          "8",
        ],
        correct: 0,
        explanation:
          "A is the only vertex with in-degree 0, so every ordering starts with A, and E and F must come after D, which must come after both B and C. B and C depend only on A, so they may appear in either order (2 ways), and E and F depend only on D, so they too may appear in either order (2 ways), giving 2 * 2 = 4 orderings: ABCDEF, ABCDFE, ACBDEF and ACBDFE. The answer 2 forgets one independent choice, and 8 assumes a third free permutation that the B->D and C->D edges forbid.",
        difficulty: "ADVANCED",
      },
      {
        text: "What is the length of the longest common subsequence of the strings X = ABCBDAB and Y = BDCABA?",
        options: [
          "3",
          "4",
          "5",
          "6",
        ],
        correct: 1,
        explanation:
          "Filling the standard DP table (rows for the prefixes of X, columns for Y = BDCABA), the j = 1..6 values of the seven rows are: A: 0 0 0 1 1 1; B: 1 1 1 1 2 2; C: 1 1 2 2 2 2; B: 1 1 2 2 3 3; D: 1 2 2 2 3 3; A: 1 2 2 3 3 4; B: 1 2 2 3 4 4. The bottom-right entry L[7][6] = 4 and no cell reaches 5. A witness of length 4 is BCAB, a subsequence of X at positions 2, 3, 6 and 7 and of Y at positions 1, 3, 4 and 5, so 4 is achievable and 3 is not the maximum.",
        difficulty: "ADVANCED",
      },
      {
        text: "KMP computes, for each pattern position, the length of the longest proper prefix of the pattern that is also a suffix ending at that position (the lps or failure array). What is the lps array for the pattern AABAAB?",
        options: [
          "[0, 1, 2, 3, 4, 0]",
          "[0, 0, 1, 0, 1, 2]",
          "[0, 1, 0, 1, 2, 3]",
          "[0, 1, 1, 2, 3, 3]",
        ],
        correct: 2,
        explanation:
          "Compute left to right: position 1 (A) matches the prefix A, so lps[1] = 1. Position 2 (B): the candidate s[1] = A mismatches B, fall back to lps[0] = 0, and s[0] = A also mismatches, so lps[2] = 0. Position 3 (A) matches s[0], so lps[3] = 1; position 4 (A) matches s[1], so lps[4] = 2; position 5 (B) matches s[2], so lps[5] = 3. The result is [0, 1, 0, 1, 2, 3], which also means a mismatch after position 6 resumes comparing at index 3 because AAB is already matched. The other options count runs of equal letters or shift the values, ignoring the proper prefix-suffix overlap rule.",
        difficulty: "ADVANCED",
      },
      {
        text: "A compressed trie (radix / Patricia trie) stores m distinct keys whose total length is L. Which bound on its node count is correct?",
        options: [
          "At most 2m - 1 nodes in total: the m leaves plus at most m - 1 branching internal nodes, independent of L",
          "Theta(L) internal nodes, because every character of every key must create its own node",
          "Exactly L - m + 1 internal nodes in the worst case",
          "Theta(m * L) nodes when all keys share a long common prefix, since shared prefixes cannot be merged",
        ],
        correct: 0,
        explanation:
          "Compression merges chains of single-child nodes into edges labelled by substrings, so every remaining internal node has at least two children. A tree with m leaves in which every internal node has at least two children has at most m - 1 internal nodes, giving at most 2m - 1 nodes overall no matter how long the keys are; the L characters live in edge labels, costing O(L) space but not nodes. Theta(L) internal nodes describes the uncompressed trie, and a long shared prefix is precisely the case compression collapses into a single edge, making the m * L claim most wrong there.",
        difficulty: "EXPERT",
      },
      {
        text: "Randomised quickselect (uniformly random pivots, recursing only into the side containing the target rank) finds the k-th smallest of n items. Which statement about its running time is correct?",
        options: [
          "Expected Theta(n log n) and worst case Theta(n^2)",
          "Expected Theta(n) and worst case Theta(n log n)",
          "Expected Theta(n log n) for the median but Theta(n) for the minimum or maximum",
          "Expected Theta(n) and worst case Theta(n^2)",
        ],
        correct: 3,
        explanation:
          "A uniformly random pivot has rank between n/4 and 3n/4 with probability 1/2, so the retained side shrinks by at least a factor 3/4 in every couple of rounds in expectation; the total partitioning work is the geometric series n + (3/4)n + (9/16)n + ... = 4n, i.e. Theta(n) expected for every rank k, including the median. The worst case (persistently extreme pivots, such as always the minimum) partitions n-1 versus 0 and degrades to Theta(n^2). Theta(n log n) is quicksort's expected cost; quickselect recurses into one side only, and no rank obeys a Theta(n log n) expected bound.",
        difficulty: "EXPERT",
      },
      {
        text: "Assume the independent-set decision problem is NP-complete. Which reduction correctly establishes that the vertex-cover decision problem is NP-complete?",
        options: [
          "G has an independent set of size k iff G has a vertex cover of size k: use the same vertex set for both",
          "G has an independent set of size k iff G has a vertex cover of size |V| - k: a set S is independent exactly when V - S covers every edge",
          "G has a vertex cover of size k iff the complement graph of G has an independent set of size k",
          "No polynomial reduction between the two problems can exist unless P = NP, so vertex cover must be proved NP-complete directly from SAT",
        ],
        correct: 1,
        explanation:
          "If S is independent, no edge lies entirely inside S, so every edge has an endpoint in V - S, making V - S a vertex cover of size |V| - k; conversely, if C covers every edge, then V - C contains no edge and is independent of size |V| - k. This bidirectional polynomial mapping transfers NP-completeness from independent set to vertex cover. An independent set in the complement graph is a clique in G, not a cover, so the third option confuses the two; using the same set ignores that the notions are complementary rather than equal; and NP-complete problems reduce to each other by definition, so the last option is backwards.",
        difficulty: "EXPERT",
      },
    ],
  },
  {
    slug: "mtech-advanced-cs",
    title: "Advanced Computer Science",
    description: "Distributed systems, advanced OS and DBMS, and computer architecture.",
    questions: [
      {
        text: "A debit-ledger service replicates across two sites and must never end up with two accepted debits that a serial execution would have rejected. A network partition leaves the minority site unable to reach the majority. Which behaviour is the appropriate CAP trade-off?",
        options: [
          "Both sites accept writes and reconcile conflicts with last-writer-wins when the partition heals",
          "The majority side keeps accepting writes; the minority site rejects conflicting writes and returns errors until the partition heals",
          "Both sites accept debits optimistically and merge balances as a convergent CRDT on reconnect",
          "Each site serves requests from the geographically closest replica, since CAP constrains only reads",
        ],
        correct: 1,
        explanation:
          "Under a partition the system must sacrifice either consistency or availability for the affected keys, and here the invariant is a business-correctness rule, so the service must choose consistency: the quorum-holding majority continues while the minority refuses writes that could later conflict. Last-writer-wins and CRDT merges can accept two debits that a serial execution would have rejected, so both available options violate the stated invariant, and CAP constrains writes at least as strictly as reads.",
        difficulty: "ADVANCED",
      },
      {
        text: "In a Raft-like consensus system, two nodes start leader elections in the same term and each receives exactly half the votes: a split vote. How is progress restored, and why does the mechanism work?",
        options: [
          "Randomised election timeouts desynchronise the retries, so the next election almost always has one candidate gather a majority before the others campaign again",
          "Voters declare the candidate with the longer log the winner of the split term, without a new election",
          "Both candidates serve as co-leaders for the term and reconcile their logs at the end of the term",
          "The previous leader resumes leadership and suppresses both candidates for the rest of the term",
        ],
        correct: 0,
        explanation:
          "A split vote is resolved by a new election in a higher term, and randomised election timeouts decorrelate when nodes retry: the candidate whose timer expires first typically contacts a majority and wins before the others start campaigning, so the probability of repeated exact splits decays quickly. Log recency decides whether a node grants its vote, but it cannot break an exact tie - it is a precondition, not a tie-breaker. Two leaders in one term are impossible because majorities intersect, and a leader whose term has ended cannot reclaim it.",
        difficulty: "ADVANCED",
      },
      {
        text: "A cache is partitioned by consistent hashing over 1,000,000 keys and 100 nodes, with several virtual nodes per physical node. One physical node is added. Roughly how many keys are expected to remap?",
        options: [
          "about 500,000",
          "about 100,000",
          "about 9,900",
          "nearly all 1,000,000",
        ],
        correct: 2,
        explanation:
          "With consistent hashing a new node takes over only the ring arc between its neighbours, so the expected fraction of keys that move is K/(N+1): 1,000,000 / 101 is about 9,900 keys. Virtual nodes smooth the load distribution but do not change this expected fraction. A scheme based on hash(key) mod 100 rehashed to mod 101 would remap almost every key, which is the problem consistent hashing exists to avoid, and 100,000 corresponds to rehashing a tenth of the keys, which no single ring insertion does.",
        difficulty: "ADVANCED",
      },
      {
        text: "PostgreSQL runs a hospital rule at REPEATABLE READ: at least one of doctors A and B must stay on-call. Transaction 1 reads that B is on-call and sets A off; transaction 2 concurrently reads that A is on-call and sets B off; both commit. Which anomaly is this, and what stops it?",
        options: [
          "A dirty read, which REPEATABLE READ permits",
          "A non-repeatable read of the doctors table, which REPEATABLE READ permits",
          "A phantom, because the second transaction observes rows inserted by the first",
          "Write skew: both transactions read overlapping snapshots and write disjoint rows, so no conflict is detected; only SERIALIZABLE (SSI) aborts one of them",
        ],
        correct: 3,
        explanation:
          "PostgreSQL's REPEATABLE READ is snapshot isolation: each transaction sees a stable snapshot, so both doctors' transactions read the other doctor as on-call, and because their updates touch different rows there is no write-write conflict to detect, yet the combined constraint is violated once both commit. This is write skew, which dirty-read, non-repeatable-read and phantom prevention do not address - snapshot isolation blocks all three of those. Only SERIALIZABLE, whose SSI machinery tracks read-write dependencies between concurrent transactions, notices the dangerous structure and aborts one of them.",
        difficulty: "EXPERT",
      },
      {
        text: "A PostgreSQL table has a B+tree composite index on (region, city). For which predicate set can the index actually bound the scan (seek), rather than merely filter rows after reading them?",
        options: [
          "city = 'Pune', because the index covers both columns",
          "region = 'WEST' AND city = 'Pune', since equality on the leading column lets the scan bound on both columns in key order",
          "region LIKE '%est', because LIKE predicates always exploit B+tree ordering",
          "region > 'M' AND city = 'Pune', with both columns used as seek bounds",
        ],
        correct: 1,
        explanation:
          "A composite B+tree orders rows by (region, city), so only an unbroken prefix of the key columns can bound a scan, and an equality on the leading column lets the second column bound the scan as well: region = 'WEST' AND city = 'Pune' seeks a contiguous range. A predicate on city alone cannot seek because rows with the same city are scattered across all regions; a leading-wildcard LIKE '%est' cannot use the ordering at all; and once region is a range (region > 'M'), the scan covers a band in which city values are unordered, so city can only filter rows, not bound the scan.",
        difficulty: "ADVANCED",
      },
      {
        text: "A classic five-stage MIPS pipeline has full forwarding. The code is:\n\nlw   $t0, 0($s1)\nadd  $t2, $t0, $t3\n\nWhich hazard occurs, and what is the standard resolution?",
        options: [
          "A read-after-write load-use data hazard: forwarding cannot deliver the loaded value in time, so one stall cycle (or a compiler-filled load-delay slot) is inserted",
          "A write-after-read hazard on $t2, resolved by register renaming",
          "A structural hazard on the register file, resolved by adding extra read ports",
          "A control hazard, because the add depends on the outcome of the load",
        ],
        correct: 0,
        explanation:
          "The add consumes $t0 in its execute stage in the same cycle the lw produces it in its memory stage, and although the MEM-to-EX forwarding path exists, the value is not ready early enough, so the hardware inserts exactly one bubble. This is a read-after-write dependence - specifically the load-use case - which full forwarding alone cannot remove; early MIPS instead exposed a load-delay slot for the compiler to fill with an independent instruction. There is no write-after-read pair (the add writes $t2, which the lw never reads), no register-file port conflict for this pair, and no branch, hence no control hazard.",
        difficulty: "ADVANCED",
      },
      {
        text: "In a snooping MESI cache, cores 1 and 2 both hold a line in the Shared state. Core 2 now wants to write to that line. What must happen before the write completes?",
        options: [
          "Both cores retain writable copies, and the memory controller merges their writes on writeback",
          "The line is written back to memory, and both cores keep it Shared while writing",
          "Core 2 issues an invalidation (read-for-ownership) on the bus; core 1 snoops it and invalidates its copy, and core 2's line ends in Modified after the write",
          "Core 1 keeps Shared while core 2 writes; core 1's copy is marked stale and refreshed on its next read",
        ],
        correct: 2,
        explanation:
          "A write requires exclusive ownership: core 2 broadcasts an invalidation (read-for-ownership) transaction, core 1 snoops it, drops its copy to Invalid, and only then does core 2 perform the write, leaving its line Modified and memory stale. Letting both cores write their private copies, or leaving a readable 'stale' copy in core 1, is precisely the divergence that cache coherence exists to prevent, and a plain writeback grants no exclusivity.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "Three CPU-bound processes arrive at time 0 in the order P1, P2, P3 with burst times 24 ms, 3 ms and 3 ms. What are the average waiting times under FCFS and under SJF?",
        options: [
          "13.3 ms and 3 ms",
          "17 ms and 6 ms",
          "13.3 ms and 6 ms",
          "17 ms and 3 ms",
        ],
        correct: 3,
        explanation:
          "FCFS runs P1 first, so the waits are 0, 24 and 27 ms, averaging (0 + 24 + 27) / 3 = 17 ms. SJF runs the 3 ms jobs first (order P2, P3, P1), so the waits are 0, 3 and 6 ms, averaging (0 + 3 + 6) / 3 = 3 ms. The 13.3 ms values come from mis-averaging (for example dropping one process from the denominator), and 6 ms would be the SJF answer if P1's wait were counted differently; the decisive effect is that SJF never lets a 24 ms job block 3 ms jobs behind it.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A primary database replicates to a standby asynchronously. The primary commits a payment, acknowledges the client, and then its storage fails before the commit record reaches the standby; failover promotes the standby. What does the client observe?",
        options: [
          "The acknowledged payment can be gone: the standby never saw the commit, so the order disappears after failover; synchronous or semi-synchronous replication is the fix",
          "The payment survives, because commits are always shipped to standbys before the client is acknowledged",
          "The payment survives, because the write-ahead log and the standby share the primary's disk",
          "The payment is automatically re-executed on the standby during failover",
        ],
        correct: 0,
        explanation:
          "Asynchronous replication acknowledges the client as soon as the primary commits locally, so the standby can lag; if the primary dies before shipping the record, the promoted standby lacks the commit and the client's acknowledged write is lost. Waiting for at least one replica (synchronous or semi-synchronous replication) is the standard fix when durability across failover matters. The second option describes synchronous replication, the fourth is impossible because the client plays no role in failover, and a shared WAL is not how replication works.",
        difficulty: "EXPERT",
      },
      {
        text: "A feed service shards posts by hash(user_id) across 64 shards. One celebrity user's traffic saturates a single shard. Which mitigation is sound?",
        options: [
          "Re-key every user with a new hash that includes a per-user random salt, so placement is re-randomised",
          "Isolate the hot entity: give the celebrity's data a dedicated shard (with aggressive caching or extra read replicas for their feed), leaving the global hash function untouched",
          "Increase the replication factor of all 64 shards equally so that every shard has more followers",
          "Append a time bucket to the shard key for every user so writes spread across buckets while single-user reads stay on one shard",
        ],
        correct: 1,
        explanation:
          "The hotspot is a single tenant, so the fix operates at entity level: pin that user to a dedicated shard, replicate or cache their feed, or split that one key into several salted subkeys whose reads are later aggregated. Re-randomising every user's placement still maps the celebrity to exactly one shard, so it changes nothing; uniformly replicating all 64 shards wastes hardware and does nothing for a write-hot leader; and time-bucketing the key for everyone turns each user's reads into fan-out queries across buckets, contradicting the claim that reads stay on one shard.",
        difficulty: "EXPERT",
      },
    ],
  },
  {
    slug: "mtech-system-design",
    title: "System Design and Architecture",
    description: "Scalability, caching, consistency, CAP trade-offs and design decisions.",
    questions: [
      {
        text: "A service handles 86.4 million requests per day with a peak factor of 2.5x the average rate, and each request appends a 2 KB record. Which pair of peak QPS and 3-year raw storage is closest?",
        options: [
          "about 1,000 QPS and about 190 TB",
          "about 2,500 QPS and about 190 TB",
          "about 1,000 QPS and about 63 TB",
          "about 2,500 QPS and about 63 TB",
        ],
        correct: 1,
        explanation:
          "Average QPS = 86,400,000 requests / 86,400 seconds = 1,000, and the 2.5x peak factor gives 2,500 QPS. Storage per day is 86.4 million records * 2 KB = 172.8 GB, and 3 years is 1,095 days, so 172.8 * 1,095 = 189,216 GB, roughly 190 TB. The 1,000 QPS options forget the peak factor, and 63 TB is exactly one year of storage (172.8 * 365 = 63,072 GB), i.e. the retention period was dropped.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A read-heavy service uses the cache-aside pattern. A nightly job updates the database directly, bypassing the application's cache layer, so cached rows stay stale until the TTL expires. Which change eliminates the stale window with the least added database load?",
        options: [
          "After the job commits, delete the affected cache keys; the next read misses and repopulates from the fresh row, with a TTL kept as a backstop for the small delete/repopulate race",
          "Migrate the application's write path to write-through caching so the cache and database update together",
          "Shorten the TTL substantially so the stale window shrinks, accepting more cache misses",
          "On every cache hit, compare the cached row's update time against the database before returning it",
        ],
        correct: 0,
        explanation:
          "Deleting the keys after the commit invalidates the stale entries: the next cache-aside read misses and reloads the committed row, and the cost is one delete per updated row regardless of read volume. Write-through only helps writes that flow through the application tier, which this job explicitly bypasses; a shorter TTL only shrinks rather than removes the window while raising the miss rate; and validating freshness on every hit turns each cache hit into a database read, defeating the cache. A residual TTL also guards against the classic race where an in-flight reader repopulates a deleted key with pre-commit data.",
        difficulty: "ADVANCED",
      },
      {
        text: "Which requirement forces the choice of a layer-7 (application-layer) load balancer rather than a layer-4 (transport-layer) one?",
        options: [
          "Translating the destination IP address and port for each connection",
          "Distributing load by hashing the client's source IP address",
          "Routing requests to different backend pools by URL path and terminating TLS at the balancer",
          "Passing encrypted client traffic through to backends without decrypting it",
        ],
        correct: 2,
        explanation:
          "Path-based routing requires reading the HTTP request line and headers, which is application-layer (layer 7) work, and TLS termination likewise requires the balancer to end the encrypted session. NAT, source-IP hashing and TLS passthrough all operate purely on IP and port information and are standard layer-4 capabilities, so none of them forces the upgrade.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A service serves 20,000 read QPS and 500 write QPS. A single node sustains about 10,000 read QPS. The dataset is 200 GB with a 20 GB hot set, and queries are arbitrary SQL over the whole dataset. What is the right first scaling move?",
        options: [
          "Shard by user_id across several nodes, because reads beyond one node require partitioning the data",
          "Add read replicas: the bottleneck is read throughput, not data size or write volume, and the whole dataset fits comfortably on a node",
          "Shard geographically so each region owns its users' writes and replicates reads globally",
          "Shard and replicate at once, because 200 GB cannot be served unsharded once reads exceed 10,000 QPS",
        ],
        correct: 1,
        explanation:
          "Two extra read replicas lift aggregate read capacity to about 30,000 QPS, comfortably above the 20,000 QPS load, while the 500 QPS of writes and the 200 GB of storage both fit a single leader, so replication solves the actual bottleneck with the least operational complexity. Sharding is the tool for data volume, write throughput or index memory exceeding one node - none of which applies here - and it would add cross-shard query complexity and rebalancing cost for no benefit; the number of bytes on disk does not cap read QPS.",
        difficulty: "ADVANCED",
      },
      {
        text: "A payment-event pipeline must not lose events and must not double-charge. The broker provides at-least-once delivery. Which consumer design meets both requirements?",
        options: [
          "Acknowledge each message before processing it, so a crash can never cause redelivery",
          "Configure the broker for at-most-once delivery and add client-side retries to fill the gaps",
          "Run a single consumer with prefetch = 1 and manual acknowledgements, which yields exactly-once processing",
          "Accept redelivery but make the effect idempotent: record each event_id in a processed-events table with a unique constraint, committed together with the side effect, so replays are no-ops",
        ],
        correct: 3,
        explanation:
          "At-least-once delivery plus idempotent processing is the standard end-to-end recipe: the consumer stores each event_id (ideally in the same transaction as the side effect, such as the ledger insert), and a redelivered event fails the unique constraint or is recognised and skipped, so nothing is lost and nothing is applied twice. Acknowledging before processing converts the system to at-most-once and loses events on crashes, and a single consumer with manual acks can still crash between processing and acknowledging, so duplicates remain - exactly-once side effects cannot be delegated to broker settings alone.",
        difficulty: "ADVANCED",
      },
      {
        text: "A client POSTs to /payments, times out on the response, and retries the same logical payment up to five times. Which server-side design makes these retries safe?",
        options: [
          "Key an idempotency record by a client-supplied idempotency key: the first request executes and stores the outcome; replays return the stored outcome without re-executing; concurrent duplicates receive a conflict or retry-later response",
          "Switch the client to PUT with the same JSON body, since PUT is idempotent by definition",
          "Deduplicate on the server by hashing the request body",
          "Have the client always wait out the full timeout before retrying, so the first attempt finishes first",
        ],
        correct: 0,
        explanation:
          "The idempotency key scopes the retry: the server executes once, persists key -> response (plus the request fingerprint and a status), and every replay with the same key returns the stored response, while a duplicate arriving while the first is in flight gets a 409. PUT is idempotent only against the same resource URI - resending the same body to a collection endpoint creates nothing identifiable to deduplicate on; body hashing wrongly collapses two legitimate identical payments (same payee and amount); and waiting does not help because the first request may already have succeeded.",
        difficulty: "ADVANCED",
      },
      {
        text: "A public API must allow an average of 10 requests per second per key but tolerate short bursts up to 20. Which rate-limiting algorithm meets this contract, and why do the alternatives fail?",
        options: [
          "A fixed 1-second window of 10, which admits the burst through its window overlap",
          "A token bucket with capacity 20 refilled at 10 tokens per second: bursts up to 20 pass and the long-run rate is bounded at 10 per second",
          "A sliding-window log, the only algorithm that permits bursts above the steady rate",
          "A leaky bucket with no queue, which passes bursts through instantly while smoothing the average",
        ],
        correct: 1,
        explanation:
          "A token bucket of capacity 20 refilled at 10 tokens/s passes an instantaneous burst of up to 20 when full while bounding the long-run average at 10/s, which is exactly the contract. A fixed 1-second window of 10 actually admits up to 20 requests within 0.2 s straddling a window boundary (10 at the end of one window, 10 at the start of the next) and then rejects the legitimate burst inside a single window, so it fails in both directions; a sliding-window log enforces a precise limit but denies anything above the steady rate and costs memory per request; and a queue-less leaky bucket drains at a fixed 10/s and never passes a burst.",
        difficulty: "ADVANCED",
      },
      {
        text: "A ticket seller must sell exactly N tickets across many app servers with no overselling. Which data-layer approach enforces the invariant?",
        options: [
          "Per-region eventually consistent counters merged with a CRDT: the counts converge, so the total sold never exceeds N",
          "Read the remaining count with quorum reads and decrement with quorum writes at consistency level ONE",
          "A linearizable store executing a conditional decrement (remaining > 0) so that every successful decrement is globally ordered against every other",
          "Sharded counters with nightly reconciliation and automatic refunds of oversold tickets",
        ],
        correct: 2,
        explanation:
          "Preventing oversell requires the check and the decrement to form one atomic, linearizable operation, such as UPDATE inventory SET remaining = remaining - 1 WHERE remaining > 0 or an equivalent serialisable transaction: every accepted decrement observes the latest committed state, so the counter can never pass zero. CRDT counters converge, but two regions can each decrement their local copy from 100 and both sell ticket 100, because the merge happens only after the oversell; quorum reads paired with consistency-ONE writes still let stale reads pass the check; and refunds after reconciliation mean tickets were oversold, which the requirement forbids.",
        difficulty: "EXPERT",
      },
      {
        text: "A URL shortener must issue 1 billion distinct short codes over its lifetime and wants to avoid per-key collision retries entirely. Codes use base62. Which design meets both goals?",
        options: [
          "5-character random keys: 62^5 = 916 million codes, which is close enough to 1 billion in practice",
          "6-character random keys with a uniqueness index: 62^6 = 56.8 billion codes make collisions rare enough to ignore",
          "SHA-1 of the long URL truncated to 6 base62 characters, storing a duplicate entry only when the target URL differs",
          "7-character keys issued from pre-sharded counter blocks: 62^7 = 3.5 trillion codes, and disjoint counter ranges make keys unique by construction",
        ],
        correct: 3,
        explanation:
          "62^5 = 916,132,832, already below 1 billion, so 5 characters cannot encode the required number of distinct keys. 62^6 = 56,800,235,584 is enough space, but drawing 1 billion keys uniformly at random yields an expected (10^9)^2 / (2 * 5.68 * 10^10), about 8.8 million collisions, so random keys still need a uniqueness index and retries; the same birthday effect applies to truncated hashes, which is why the third option still needs comparison-and-rehash logic. Counter blocks (each app server drawing a disjoint range) make every key unique by construction, and 7 characters give 62^7 = 3,521,614,606,208 codes, ample headroom.",
        difficulty: "EXPERT",
      },
      {
        text: "A CDN fronts a site with /assets (shared JS, CSS and images) and /api/profile (per-user JSON). Which cache-control strategy prevents one user's profile from being served to another while still caching shared content?",
        options: [
          "/assets: public with a long max-age and content-hashed URLs; /api/profile: private (or no-store), so shared edge caches never store per-user bodies",
          "Mark both paths public with a short TTL: the CDN keys its entries by the session cookie automatically",
          "Add Vary: Authorization to /api/profile with a long max-age: the CDN then safely stores a separate copy per user",
          "Use the same strong ETag for all users on /api/profile so 304 responses make it safe",
        ],
        correct: 0,
        explanation:
          "Shared, immutable assets get public caching with a long max-age (content-hashed URLs make invalidation a non-issue), while personalised JSON is marked private or no-store so no shared cache, CDN or intermediary, may store it. CDNs do not key entries by cookies, so the second option would serve user A's cached body to user B; Vary: Authorization does not create safe per-user copies, since most CDNs refuse to cache responses to requests carrying an Authorization header and forcing it would explode the cache into per-token variants; and an ETag is a revalidation token, not an access-control check, so a cached body would still be served to whoever requests the URL.",
        difficulty: "EXPERT",
      },
    ],
  },
]
