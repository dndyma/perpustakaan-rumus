import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding for 80+ CP & Interview Formulas...');

  const fastCategory = await prisma.category.findUnique({
    where: { slug: 'cara-cepat' }
  });

  if (!fastCategory) {
    throw new Error('Category "Cara Cepat" not found!');
  }

  const cpFormulas = [
    // --- BITWISE TRICKS (1-15) ---
    { title: 'Clear Lowest Set Bit', slug: 'clear-lowest-set-bit', equation: 'x \\ \\& \\ (x - 1)', description: 'Menghapus bit 1 paling kanan (paling rendah). Sering digunakan untuk iterasi bit yang menyala pada Fenwick Tree atau Brian Kernighan algorithm.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Get Lowest Set Bit', slug: 'get-lowest-set-bit', equation: 'x \\ \\& \\ (-x)', description: 'Mendapatkan nilai dari bit 1 paling kanan. Berguna di struktur data Binary Indexed Tree (BIT).', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'XOR with Self', slug: 'xor-self', equation: 'x \\oplus x = 0', description: 'Elemen yang di-XOR dengan dirinya sendiri selalu bernilai 0. Sangat berguna untuk soal "Find the Single Number" di LeetCode.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'XOR with Zero', slug: 'xor-zero', equation: 'x \\oplus 0 = x', description: '0 adalah elemen identitas untuk XOR.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Set Lowest Unset Bit', slug: 'set-lowest-unset-bit', equation: 'x \\ | \\ (x + 1)', description: 'Menyalakan bit 0 yang paling kanan.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Check Odd/Even', slug: 'check-odd-even', equation: '(x \\ \\& \\ 1) == 1', description: 'Cara tercepat (O(1) CPU tick) mengecek ganjil genap dibanding menggunakan operator modulo % 2.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Multiply by Power of 2', slug: 'mult-power-2', equation: 'x \\ll n', description: 'Ekuivalen dengan $x \\times 2^n$. Shift kiri jauh lebih efisien di CPU.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Divide by Power of 2', slug: 'div-power-2', equation: 'x \\gg n', description: 'Ekuivalen dengan pembagian integer $x / 2^n$. Shift kanan sangat sering dipakai di Binary Search.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Swap Trick (Tanpa Temp)', slug: 'swap-trick-bitwise', equation: 'x = x \\oplus y; \\ y = x \\oplus y; \\ x = x \\oplus y;', description: 'Menukar dua variabel integer tanpa menggunakan variabel tambahan (temp).', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Two\'s Complement (Negasi)', slug: 'twos-complement', equation: '-x = \\sim x + 1', description: 'Cara representasi bilangan negatif di dalam sistem biner komputer (inverse bit ditambah satu).', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Popcount (Count Set Bits)', slug: 'popcount-builtin', equation: '\\text{\\_\\_builtin\\_popcount}(x)', description: 'Fungsi built-in compiler C++ GCC untuk menghitung jumlah bit 1 dalam angka secara hardware instruction.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Clear All Trailing Ones', slug: 'clear-trailing-ones', equation: 'x \\ \\& \\ (x + 1)', description: 'Menghapus semua bit 1 beruntun dari sisi paling kanan.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Next Power of 2', slug: 'next-power-of-2', equation: 'x \\text{ didekatkan ke } 2^{\\lceil \\log_2 x \\rceil}', description: 'Berguna untuk mengalokasikan memori dinamis atau ukuran array pada Segment Tree.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Gray Code Generation', slug: 'gray-code-gen', equation: 'G(x) = x \\oplus (x \\gg 1)', description: 'Mengubah bilangan biner biasa ke kode Gray di mana setiap nilai berurutan hanya beda 1 bit.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },
    { title: 'Check if Power of 4', slug: 'check-power-of-4', equation: '(x > 0) \\ \\&\\& \\ (x \\ \\& \\ (x - 1) == 0) \\ \\&\\& \\ (x \\ \\& \\ \\text{0xAAAAAAAA} == 0)', description: 'Trik LeetCode untuk mengecek bilangan pangkat 4 murni menggunakan bitmasking selang-seling.', categoryId: fastCategory.id, subcategory: 'Bitwise Tricks' },

    // --- GRAPH THEORY (16-30) ---
    { title: 'BFS Queue State', slug: 'bfs-queue', equation: 'O(V + E)', description: 'Pencarian Melebar (Breadth-First Search). Algoritma standar menemukan lintasan terpendek di graph tanpa bobot.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'DFS Stack State', slug: 'dfs-stack', equation: 'O(V + E)', description: 'Pencarian Mendalam (Depth-First Search). Digunakan untuk konektivitas, deteksi siklus, dan topological sort.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Dijkstra Relaxation', slug: 'dijkstra-relax', equation: 'd[v] = \\min(d[v], d[u] + w(u, v))', description: 'Lintasan terpendek (Shortest Path) dari 1 titik ke titik lain dengan syarat tidak boleh ada bobot negatif.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Bellman-Ford Algorithm', slug: 'bellman-ford', equation: 'O(V \\times E)', description: 'Mencari shortest path pada graph yang memiliki edge berbobot negatif, dan mendeteksi siklus negatif.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Floyd-Warshall Algorithm', slug: 'floyd-warshall', equation: 'd[i][j] = \\min(d[i][j], d[i][k] + d[k][j])', description: 'All-Pairs Shortest Path (semua pasangan) dalam waktu $O(V^3)$. Menggunakan Dynamic Programming.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Kruskal\'s MST (DSU)', slug: 'kruskal-mst', equation: 'O(E \\log E)', description: 'Mencari Minimum Spanning Tree dengan mengurutkan edge dan menggabungkannya memakai Disjoint Set Union.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Prim\'s MST', slug: 'prim-mst', equation: 'O(E \\log V)', description: 'Mencari MST dengan menumbuhkan satu pohon cabang per cabang dari vertex terdekat (Priority Queue).', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Kahn\'s Topological Sort', slug: 'kahns-topological', equation: 'O(V + E)', description: 'Mengurutkan node Directed Acyclic Graph (DAG) menggunakan antrean (Queue) berdasar in-degree 0.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Tarjan\'s SCC', slug: 'tarjan-scc', equation: 'O(V + E)', description: 'Mencari Strongly Connected Components dalam 1 kali DFS menggunakan array low-link value.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Kosaraju\'s SCC', slug: 'kosaraju-scc', equation: 'O(V + E)', description: 'Algoritma dua-pass DFS (DFS maju dan DFS di graph terbalik) untuk mencari SCC.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Articulation Point', slug: 'articulation-point', equation: '\\text{low}[v] \\geq \\text{tin}[u]', description: 'Mencari titik rawan (Cut Vertex) yang jika dihapus akan memecah graph menjadi beberapa komponen.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Bridges (Cut Edge)', slug: 'bridges-graph', equation: '\\text{low}[v] > \\text{tin}[u]', description: 'Mencari edge rawan yang jika diputus akan membelah graph.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Euler Tour', slug: 'euler-tour', equation: 'O(V + E)', description: 'Melintasi graph dengan cara mendaftarkan waktu masuk dan keluar node. Berguna meratakan struktur Tree ke dalam Array 1D.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Lowest Common Ancestor (Binary Lifting)', slug: 'lca-binary-lifting', equation: 'O(\\log N) \\text{ per query}', description: 'Mencari nenek moyang terdekat dari 2 node di Tree dalam log-time menggunakan tabel sparse pointer $2^k$.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },
    { title: 'Ford-Fulkerson Max Flow', slug: 'ford-fulkerson', equation: 'O(E \\cdot F)', description: 'Mencari aliran maksimum dalam network/graph mengalir dengan menemukan augmenting path.', categoryId: fastCategory.id, subcategory: 'Graph Algorithms' },

    // --- MATH, STRINGS & LEETCODE (31-50) ---
    { title: 'Fast Fourier Transform (FFT)', slug: 'fft-polynomial', equation: 'O(N \\log N)', description: 'Mengalikan dua polinomial raksasa sangat cepat. Banyak dipakai di kombinatorika probabilitas CP lanjutan.', categoryId: fastCategory.id, subcategory: 'Math Lanjutan' },
    { title: 'Karatsuba Multiplication', slug: 'karatsuba-mult', equation: 'O(N^{\\log_2 3}) \\approx O(N^{1.58})', description: 'Algoritma Divide and Conquer untuk mengalikan 2 angka raksasa (BigInt).', categoryId: fastCategory.id, subcategory: 'Math Lanjutan' },
    { title: 'Convex Hull (Graham Scan)', slug: 'convex-hull-graham', equation: 'O(N \\log N)', description: 'Mencari batas terluar (poligon pelindung) dari kumpulan titik 2D (Geometry CP).', categoryId: fastCategory.id, subcategory: 'Computational Geometry' },
    { title: 'Point in Polygon (Ray Casting)', slug: 'ray-casting-polygon', equation: 'O(N)', description: 'Mengecek apakah sebuah titik berada di dalam poligon dengan menarik garis maya dan menghitung perpotongan ganjil/genap.', categoryId: fastCategory.id, subcategory: 'Computational Geometry' },
    { title: 'Line Intersection (Cross Product)', slug: 'line-intersection-cross', equation: '(P_2 - P_1) \\times (P_3 - P_1)', description: 'Menghitung cross product untuk mendeteksi apakah perputaran arahnya searah (Clockwise) atau berlawanan (CCW).', categoryId: fastCategory.id, subcategory: 'Computational Geometry' },
    { title: 'Z-Algorithm (String)', slug: 'z-algorithm', equation: 'O(N + M)', description: 'Mencocokkan pola string (pattern matching) menggunakan array prefix terpanjang yang mirip dirinya sendiri.', categoryId: fastCategory.id, subcategory: 'String Algorithms' },
    { title: 'KMP Failure Function', slug: 'kmp-lps', equation: 'O(N + M)', description: 'Array LPS (Longest Prefix which is also Suffix). String matching tanpa mengulang indeks karakter.', categoryId: fastCategory.id, subcategory: 'String Algorithms' },
    { title: 'Rabin-Karp Rolling Hash', slug: 'rabin-karp-hash', equation: 'H_{i} = (H_{i-1} \\cdot B - C_{old} \\cdot B^M + C_{new}) \\pmod{P}', description: 'Mencocokkan substring dalam $O(1)$ dengan mempertahankan nilai hash yang digulirkan (rolling hash).', categoryId: fastCategory.id, subcategory: 'String Algorithms' },
    { title: 'Manacher\'s Algorithm', slug: 'manachers-palindrome', equation: 'O(N)', description: 'Mencari Longest Palindromic Substring dalam waktu linear.', categoryId: fastCategory.id, subcategory: 'String Algorithms' },
    { title: 'Trie (Prefix Tree)', slug: 'trie-data-structure', equation: 'O(L) \\text{ insert/search}', description: 'Struktur data pohon pencarian untuk auto-complete kata dan pencarian awalan string yang super cepat.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'Suffix Automaton', slug: 'suffix-automaton', equation: 'O(N)', description: 'DAG minimal yang menerima semua suffix (akhiran) dari sebuah string.', categoryId: fastCategory.id, subcategory: 'String Algorithms' },
    { title: 'Aho-Corasick Automaton', slug: 'aho-corasick', equation: 'O(N + M + Z)', description: 'Algoritma mesin pencari banyak string sekaligus (Multiple Pattern Matching) dengan memanfaatkan Trie dan Failure Links.', categoryId: fastCategory.id, subcategory: 'String Algorithms' },
    { title: 'Sliding Window Maximum (Deque)', slug: 'sliding-window-deque', equation: 'O(N)', description: 'Mencari nilai maksimum dari seluruh jendela subarray ukuran K yang bergeser, menggunakan antrean dua ujung (Monotonic Deque).', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Two Pointers (Sorted Sum)', slug: 'two-pointers-sum', equation: 'O(N)', description: 'Mencari 2 angka bertotal $X$ di array terurut. Pointer kiri ++ jika kurang, pointer kanan -- jika lebih.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Linked List Cycle (Tortoise & Hare)', slug: 'list-cycle-tortoise-hare', equation: 'O(N)', description: 'Pointer kelinci (jalan 2 node) dan kura-kura (1 node). Jika ada cycle (putaran), mereka pasti bertemu.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Quick Select (K-th Element)', slug: 'quick-select', equation: 'O(N) \\text{ rata-rata}', description: 'Mencari nilai terkecil ke-K dalam array tak berurut tanpa harus mengurutkan seluruhnya (modifikasi QuickSort).', categoryId: fastCategory.id, subcategory: 'Algorithms' },
    { title: 'Merge Sort Inversions Count', slug: 'merge-sort-inversions', equation: 'O(N \\log N)', description: 'Menghitung jumlah inversi (pasangan i < j dimana A[i] > A[j]) dalam array.', categoryId: fastCategory.id, subcategory: 'Algorithms' },
    { title: 'Binary Search Predicate', slug: 'binary-search-predicate', equation: 'F, F, F, T, T, T', description: 'Mencari index elemen pertama yang memenuhi syarat (Lower Bound). Selalu pakai fungsi syarat $f(x)$ monoton.', categoryId: fastCategory.id, subcategory: 'Algorithms' },
    { title: 'Ternary Search', slug: 'ternary-search', equation: 'O(\\log_3 N)', description: 'Mencari nilai puncak / dasar pada fungsi unimodal (berbentuk gunung/lembah). Membagi range jadi 3 bagian.', categoryId: fastCategory.id, subcategory: 'Algorithms' },
    { title: 'Mo\'s Algorithm', slug: 'mos-algorithm', equation: 'O((N+Q)\\sqrt{N})', description: 'Mengurutkan query offline berdasarkan blok (Square Root Decomposition) agar pergerakan dua pointer range minimal.', categoryId: fastCategory.id, subcategory: 'Algorithms' },

    // --- DP & DATA STRUCTURES (51-70) ---
    { title: '0/1 Knapsack DP', slug: '0-1-knapsack', equation: 'dp[i][w] = \\max(dp[i-1][w], dp[i-1][w-W[i]] + V[i])', description: 'Masalah legendaris: Memilih barang untuk masuk ransel kapasitas W demi total profit maksimum.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Unbounded Knapsack DP', slug: 'unbounded-knapsack', equation: 'dp[w] = \\max(dp[w], dp[w-W[i]] + V[i])', description: 'Sama seperti Knapsack, namun satu barang boleh diambil berkali-kali.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Longest Common Subsequence (LCS)', slug: 'lcs-dp', equation: 'dp[i][j] = \\begin{cases} dp[i-1][j-1]+1 & S[i]==T[j] \\\\ \\max(dp[i-1][j], dp[i][j-1]) \\end{cases}', description: 'Mencari string berurutan terpanjang yang sama di 2 string. Klasik di DNA Sequencing.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Longest Increasing Subsequence (LIS)', slug: 'lis-n-log-n', equation: 'O(N \\log N)', description: 'DP yang dipadukan Binary Search. Menyimpan deret terkecil yang bisa menutup panjang LIS ke-k.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Matrix Chain Multiplication', slug: 'matrix-chain-dp', equation: 'O(N^3)', description: 'Mencari urutan perkalian matriks agar jumlah operasi perkalian skalar seminimal mungkin.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Edit Distance (Levenshtein)', slug: 'edit-distance-dp', equation: 'O(N \\times M)', description: 'Menghitung jumlah langkah minimum (insert, delete, replace) untuk mengubah kata A ke B.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Coin Change DP', slug: 'coin-change-dp', equation: 'dp[x] = \\min_c (dp[x - c] + 1)', description: 'Jumlah koin minimum untuk membentuk nilai X.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Tree DP (In/Out)', slug: 'tree-dp', equation: 'O(V)', description: 'DP yang diproses di atas pohon dari daun (leaf) hingga ke akar (root), dan sebaliknya.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Digit DP', slug: 'digit-dp', equation: 'dp(idx, \\text{tight}, \\text{sum})', description: 'Menghitung jumlah kemunculan angka/kriteria tertentu dari range 1 hingga raksasa N dalam $O(\\text{panjang digit})$.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Bitmask DP (TSP)', slug: 'tsp-bitmask-dp', equation: 'O(N^2 2^N)', description: 'Menyelesaikan Traveling Salesperson Problem (NP-Hard) di mana status kunjungan disimpan dalam mask integer biner.', categoryId: fastCategory.id, subcategory: 'Dynamic Programming' },
    { title: 'Segment Tree (Point Update)', slug: 'segment-tree-point', equation: 'O(\\log N)', description: 'Struktur pohon biner untuk mempercepat Range Sum / Min / Max queries beserta update-nya.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'Segment Tree (Lazy Propagation)', slug: 'segment-tree-lazy', equation: 'O(\\log N)', description: 'Mengizinkan UPDATE BERENTETAN (Range Update) pada array, memperbarui nodenya belakangan saja jika dikunjungi.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'Binary Indexed Tree (Fenwick)', slug: 'fenwick-tree', equation: 'O(\\log N)', description: 'Versi Segment Tree yang jauh lebih ringan memori, menggunakan manipulasi bit biner ($x \\& -x$) untuk range queries prefix.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'DSU (Path Compression)', slug: 'dsu-path-compression', equation: '\\approx O(1)', description: 'Memperpendek tree pencarian root ke-satu lompatan saja saat melakukan fungsi Find.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'DSU (Union by Size/Rank)', slug: 'dsu-union-rank', equation: '\\approx O(1)', description: 'Menggabungkan himpunan yang lebih kecil / pendek di bawah root himpunan yang lebih besar agar tree rata.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'Sparse Table (RMQ)', slug: 'sparse-table-rmq', equation: 'O(1) \\text{ Query, } O(N \\log N) \\text{ Build}', description: 'Cara tercepat menjawab Range Minimum Query, namun hanya berlaku pada array Statis (tidak ada update).', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'Treap (Tree + Heap)', slug: 'treap-cartesian', equation: 'O(\\log N)', description: 'Struktur data Randomized Binary Search Tree, memegang kondisi BST di Key, kondisi Heap di Priority.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'Splay Tree', slug: 'splay-tree', equation: 'O(\\log N) \\text{ Amortized}', description: 'BST yang membawa elemen terakhir yang diakses naik menuju Root (Splaying) agar sering diakses makin cepat.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'AVL Tree', slug: 'avl-tree-rotations', equation: 'O(\\log N)', description: 'Self-balancing BST paling ketat beda tinggi subpohonnya maksimal 1.', categoryId: fastCategory.id, subcategory: 'Data Structures' },
    { title: 'Red-Black Tree', slug: 'red-black-tree', equation: 'O(\\log N)', description: 'Self-balancing BST yang ada di belakang `std::set` (C++) dan `TreeMap` (Java). Memperbolehkan ketidakseimbangan rona merah hitam.', categoryId: fastCategory.id, subcategory: 'Data Structures' },

    // --- LEETCODE INTERVIEW TOP (71-80) ---
    { title: 'LRU Cache', slug: 'lru-cache-design', equation: 'O(1) \\text{ put/get}', description: 'Trik desain arsitektur menggunakan HashMap dan Doubly Linked List untuk menendang item yang paling lama tidak digunakan (Least Recently Used).', categoryId: fastCategory.id, subcategory: 'System Design / Interview' },
    { title: 'LFU Cache', slug: 'lfu-cache-design', equation: 'O(1) \\text{ put/get}', description: 'Menghapus Least Frequently Used (paling jarang diakses). Membutuhkan map dari Frekuensi ke Doubly Linked List.', categoryId: fastCategory.id, subcategory: 'System Design / Interview' },
    { title: 'Min Stack', slug: 'min-stack-trick', equation: 'O(1) \\text{ semua operasi}', description: 'Simpan Stack berisi sepasang `(value, current_minimum)` untuk mendapatkan elemen minimum stack kapan saja.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Queue using Stacks', slug: 'queue-using-stacks', equation: 'O(1) \\text{ Amortized}', description: 'Gunakan 2 Stack (Input Stack dan Output Stack). Pop selalu dari Output, jika kosong tuang Input ke Output (membalikkan urutan).', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Stack using Queues', slug: 'stack-using-queues', equation: 'O(N) \\text{ push}', description: 'Setiap push ke Queue, putar ulang (pop lalu push di belakangnya) sebanyak N-1 kali sehingga item barunya ada di paling depan.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Next Greater Element', slug: 'next-greater-element', equation: 'O(N) \\text{ menggunakan Monotonic Stack}', description: 'Melintasi array, jika elemen baru lebih besar dari top stack, berarti elemen tersebut adalah Next Greater bagi top stack itu.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Largest Rectangle in Histogram', slug: 'largest-rectangle-histogram', equation: 'O(N)', description: 'Menggunakan Monotonic Increasing Stack untuk melacak batang dan lebarnya.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Trapping Rain Water', slug: 'trapping-rain-water', equation: 'O(N) \\text{ Time, } O(1) \\text{ Space}', description: 'Gunakan 2 Pointers kiri kanan, bergeser dari sisi pilar yang lebih rendah untuk menjamin ember terbentuk.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Word Ladder (BFS String)', slug: 'word-ladder-bfs', equation: 'O(N \\times M \\times 26)', description: 'Ubah string jadi soal Graph. Temukan rute terpendek dengan mengganti 1 huruf alfabet per level BFS.', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
    { title: 'Minimum Window Substring', slug: 'minimum-window-substring', equation: 'O(N)', description: 'Geser pointer `right` untuk penuhi kondisi (Expand), lalu geser pointer `left` untuk persempit ukuran valid (Shrink).', categoryId: fastCategory.id, subcategory: 'LeetCode Tricks' },
  ];

  for (const formula of cpFormulas) {
    const data = { ...formula, variables: '[]', examples: '', notes: '' };
    await prisma.formula.upsert({
      where: { slug: data.slug },
      update: data,
      create: data,
    });
  }

  console.log(`✅ Seeding Part 2 completed successfully! Processed ${cpFormulas.length} new CP/Interview formulas.`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
