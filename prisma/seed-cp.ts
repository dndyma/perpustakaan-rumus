import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding for Competitive Programming (CP) Math...');

  const fastCategory = await prisma.category.findUnique({
    where: { slug: 'cara-cepat' }
  });

  if (!fastCategory) {
    throw new Error('Category "Cara Cepat" not found!');
  }

  const cpFormulas = [
    {
      title: 'Fast (Binary) Exponentiation',
      slug: 'binary-exponentiation',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan CP',
      equation: 'a^n = \\begin{cases} 1 & n = 0 \\\\ (a^{\\frac{n}{2}})^2 & n \\text{ genap} \\\\ a \\cdot (a^{\\frac{n-1}{2}})^2 & n \\text{ ganjil} \\end{cases}',
      description: 'Menghitung $a^n \\pmod{m}$ dalam waktu $O(\\log n)$ dan bukannya $O(n)$. Sangat krusial dalam CP untuk menghitung pangkat yang sangat besar.',
      variables: JSON.stringify([
        { symbol: 'a', definition: 'Basis (bilangan pokok)' },
        { symbol: 'n', definition: 'Pangkat' },
        { symbol: 'm', definition: 'Modulo (biasanya $10^9+7$)' }
      ]),
      units: '-',
      examples: 'Hitung $2^{10}$. Karena 10 genap, sama dengan $(2^5)^2$. Karena 5 ganjil, $2 \\cdot (2^2)^2$. Lakukan bitwise shift. Jauh lebih cepat dari mengalikan 2 sebanyak 10 kali.',
      notes: 'Intuisi: Menggunakan representasi biner dari pangkat. Jika bit ke-$i$ adalah 1, kalikan hasilnya dengan basis yang dikuadratkan terus menerus.',
      tags: 'cp,modular,exponentiation,log-n,cepat',
    },
    {
      title: 'Fermat\'s Little Theorem (Modular Inverse)',
      slug: 'fermat-little-theorem',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan CP',
      equation: 'a^{p-1} \\equiv 1 \\pmod{p} \\implies a^{-1} \\equiv a^{p-2} \\pmod{p}',
      description: 'Cara paling umum di CP untuk mencari *Modular Multiplicative Inverse* dari $a$ terhadap modulo $p$ (di mana $p$ adalah bilangan prima).',
      variables: JSON.stringify([
        { symbol: 'a', definition: 'Bilangan bulat' },
        { symbol: 'p', definition: 'Bilangan prima (seringkali $10^9+7$)' },
        { symbol: 'a^{-1}', definition: 'Modular inverse' }
      ]),
      units: '-',
      examples: 'Jika Anda harus menghitung $\\frac{x}{y} \\pmod{p}$, Anda tidak bisa membagi biasa. Anda harus mengalikan $x \\cdot y^{-1} \\pmod{p}$, di mana $y^{-1} = y^{p-2} \\pmod{p}$.',
      notes: 'Intuisi: Syarat mutlaknya $p$ HARUS bilangan prima. Gunakan Binary Exponentiation untuk menghitung $a^{p-2}$ dalam $O(\\log p)$.',
      tags: 'cp,modulo,fermat,inverse,prima,cepat',
    },
    {
      title: 'Euler\'s Totient Function (Phi)',
      slug: 'euler-totient-function',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan CP',
      equation: '\\phi(n) = n \\prod_{p|n} \\left(1 - \\frac{1}{p}\\right)',
      description: 'Menghitung jumlah bilangan bulat positif hingga $n$ yang relatif prima (koprima) dengan $n$. Digunakan di *Euler\'s Theorem*: $a^{\\phi(n)} \\equiv 1 \\pmod{n}$.',
      variables: JSON.stringify([
        { symbol: 'n', definition: 'Bilangan bulat positif' },
        { symbol: 'p', definition: 'Faktor prima unik dari $n$' }
      ]),
      units: '-',
      examples: '$\\phi(12)$. Faktor prima dari 12 adalah 2 dan 3. $\\phi(12) = 12 \\cdot (1 - 1/2) \\cdot (1 - 1/3) = 12 \\cdot (1/2) \\cdot (2/3) = 4$. Bilangannya adalah 1, 5, 7, 11.',
      notes: 'Intuisi: Digunakan untuk mereduksi pangkat raksasa jika modulo $n$ bukan bilangan prima. Modulo di pangkat akan menjadi $\\pmod{\\phi(n)}$.',
      tags: 'cp,euler,totient,coprime,modulo,cepat',
    },
    {
      title: 'Sieve of Eratosthenes',
      slug: 'sieve-eratosthenes',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan CP',
      equation: '\\text{Time Complexity: } O(N \\log \\log N)',
      description: 'Algoritma super cepat untuk menemukan semua bilangan prima dari 1 hingga $N$.',
      variables: JSON.stringify([
        { symbol: 'N', definition: 'Batas maksimum bilangan yang dicari primanya (biasanya $\\leq 10^7$)' }
      ]),
      units: '-',
      examples: 'Buat array boolean dari 2 ke $N$, inisialisasi *true*. Mulai dari $p=2$, tandai semua kelipatan $p$ ($2p, 3p, ...$) sebagai *false*. Bilangan yang tersisa adalah prima.',
      notes: 'Intuisi: Cukup iterasi $p$ hingga $\\sqrt{N}$. Untuk efisiensi ekstra di CP, kelipatan dimulai dari $p^2$.',
      tags: 'cp,prima,sieve,prime-generation,cepat',
    },
    {
      title: 'Kombinasi Modulo (nCr mod p)',
      slug: 'ncr-modulo',
      categoryId: fastCategory.id,
      subcategory: 'Kombinatorika CP',
      equation: '\\binom{n}{r} \\pmod{p} = \\frac{n!}{r!(n-r)!} \\pmod{p} = n! \\cdot (r!)^{-1} \\cdot ((n-r)!)^{-1} \\pmod{p}',
      description: 'Cara standar mencari Kombinasi (memilih $r$ dari $n$) dalam CP yang angkanya raksasa sehingga harus di-modulo $p$.',
      variables: JSON.stringify([
        { symbol: 'n', definition: 'Total item' },
        { symbol: 'r', definition: 'Item yang dipilih' },
        { symbol: 'p', definition: 'Modulo prima (misal $10^9+7$)' }
      ]),
      units: '-',
      examples: 'Dalam kode, kita *precompute* (hitung di awal) nilai faktorial dari 1 hingga $N$, dan *inverse factorial* nya dalam $O(N)$. Pemanggilan $\\binom{n}{r}$ setelahnya hanya $O(1)$.',
      notes: 'Intuisi: Ingat, pembagian di dunia modulo dilakukan dengan mengalikan *modular inverse* (Fermat\'s Little Theorem).',
      tags: 'cp,kombinatorika,ncr,modulo,faktorial,cepat',
    },
    {
      title: 'Stars and Bars (Kombinatorika)',
      slug: 'stars-and-bars',
      categoryId: fastCategory.id,
      subcategory: 'Kombinatorika CP',
      equation: '\\binom{n + k - 1}{k - 1}',
      description: 'Rumus cepat untuk mencari banyaknya cara mendistribusikan $n$ barang identik ke dalam $k$ kotak (boleh kosong).',
      variables: JSON.stringify([
        { symbol: 'n', definition: 'Jumlah barang identik (Stars)' },
        { symbol: 'k', definition: 'Jumlah kotak/partisi (Bars)' }
      ]),
      units: '-',
      examples: 'Berapa banyak cara memberikan 5 permen identik ke 3 anak (anak boleh tidak dapat)? $n=5, k=3$. Jawabannya $\\binom{5 + 3 - 1}{3 - 1} = \\binom{7}{2} = 21$ cara.',
      notes: 'Intuisi: Bayangkan permen sebagai bintang (stars) dan pemisah antar anak sebagai palang (bars). Ada $k-1$ palang untuk membagi ke $k$ anak.',
      tags: 'cp,kombinatorika,stars-and-bars,partisi,cepat',
    },
    {
      title: 'Matrix Exponentiation (Fibonacci O(log n))',
      slug: 'matrix-exponentiation',
      categoryId: fastCategory.id,
      subcategory: 'Aljabar & DP CP',
      equation: '\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} F_1 \\\\ F_0 \\end{pmatrix}',
      description: 'Teknik *cheat* CP untuk mencari bilangan Fibonacci (atau deret rekursif linear lainnya) ke-$N$ dalam waktu $O(\\log N)$, bukan $O(N)$. Sangat berguna jika $N$ sampai $10^{18}$.',
      variables: JSON.stringify([
        { symbol: 'F_n', definition: 'Bilangan deret ke-n' },
        { symbol: 'n', definition: 'Indeks deret yang sangat besar' }
      ]),
      units: '-',
      examples: 'Untuk mencari Fibonacci ke-$10^{15} \\pmod{10^9+7}$, buat matriks transisi 2x2. Pangkatkan matriks tersebut menggunakan fungsi Binary Exponentiation.',
      notes: 'Intuisi: Mengubah masalah rekursi linear menjadi perkalian matriks, sehingga bisa diaplikasikan pemangkatan cepat logaritmik.',
      tags: 'cp,matriks,fibonacci,dp,log-n,cepat',
    },
    {
      title: 'Catalan Numbers',
      slug: 'catalan-numbers',
      categoryId: fastCategory.id,
      subcategory: 'Kombinatorika CP',
      equation: 'C_n = \\frac{1}{n+1} \\binom{2n}{n} = \\frac{(2n)!}{(n+1)! n!}',
      description: 'Deret ajaib yang muncul di ratusan soal CP. Menggambarkan jumlah ekspresi tanda kurung valid, jumlah BST dari $n$ node, atau triangulasi poligon.',
      variables: JSON.stringify([
        { symbol: 'C_n', definition: 'Bilangan Catalan ke-n' },
        { symbol: 'n', definition: 'Jumlah pasangan' }
      ]),
      units: '-',
      examples: 'Berapa banyak kombinasi kurung valid dari 3 pasang kurung () () ()? Jawabannya $C_3 = \\frac{1}{4} \\binom{6}{3} = \\frac{1}{4} \\times 20 = 5$. Yaitu: ((())), (()()), (())(), ()(()), ()()().',
      notes: 'Intuisi: Jika dalam soal DP kamu menemukan relasi rekursi $C_n = \\sum C_i \\cdot C_{n-1-i}$, itu dipastikan adalah Catalan Number!',
      tags: 'cp,catalan,kombinatorika,bst,kurung,cepat',
    },
    {
      title: 'Inclusion-Exclusion Principle (PIE)',
      slug: 'inclusion-exclusion',
      categoryId: fastCategory.id,
      subcategory: 'Kombinatorika CP',
      equation: '|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|',
      description: 'Prinsip Inklusi-Eksklusi. Digunakan untuk menghitung ukuran gabungan beberapa himpunan yang beririsan.',
      variables: JSON.stringify([
        { symbol: 'A, B, C', definition: 'Himpunan' },
        { symbol: '|...|', definition: 'Kardinalitas (jumlah elemen)' }
      ]),
      units: '-',
      examples: 'Mencari jumlah bilangan dari 1 ke $N$ yang habis dibagi 2 atau 3. Tambahkan yang dibagi 2, tambahkan yang dibagi 3, kurangi yang dibagi KPK-nya (yaitu 6).',
      notes: 'Intuisi: Tambah semua ukuran tunggal, kurangi semua irisan sepasang, tambah irisan tiga serangkai, kurangi empat, dst (berganti tanda).',
      tags: 'cp,pie,himpunan,kombinatorika,irisan,cepat',
    },
    {
      title: 'Extended Euclidean Algorithm',
      slug: 'extended-euclidean',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan CP',
      equation: 'a \\cdot x + b \\cdot y = \\gcd(a, b)',
      description: 'Algoritma untuk mencari koefisien $x$ dan $y$ (Identitas Bézout) sekaligus mencari FPB/GCD dari $a$ dan $b$.',
      variables: JSON.stringify([
        { symbol: 'a, b', definition: 'Bilangan bulat' },
        { symbol: 'x, y', definition: 'Koefisien yang dicari (bisa negatif)' }
      ]),
      units: '-',
      examples: 'Untuk memecahkan persamaan linear Diophantine $ax + by = c$, solusi hanya ada jika $c$ kelipatan dari $\\gcd(a,b)$. Algoritma Extended Euclid mencari akar solusinya.',
      notes: 'Intuisi: Berjalan persis seperti algoritma modulo Euclid, tapi dengan melacak mundur sisa baginya.',
      tags: 'cp,gcd,euclid,diophantine,bezout,cepat',
    },
    {
      title: 'Sprague-Grundy Theorem (Nim Game)',
      slug: 'sprague-grundy-nim',
      categoryId: fastCategory.id,
      subcategory: 'Game Theory CP',
      equation: '\\text{Nim-Sum} = X_1 \\oplus X_2 \\oplus \\dots \\oplus X_n = 0 \\implies \\text{Pemain ke-2 Menang}',
      description: 'Teorema pamungkas untuk Game Theory (Game kombinatorial tak memihak/impartial).',
      variables: JSON.stringify([
        { symbol: 'X_i', definition: 'Ukuran tumpukan ke-i' },
        { symbol: '\\oplus', definition: 'Operasi bitwise XOR' }
      ]),
      units: '-',
      examples: 'Ada 3 tumpukan batu: 3, 4, 5. Hasil XOR = 3 ^ 4 ^ 5 = 2 (tidak nol). Maka pemain yang bergiliran *pertama* pasti memiliki strategi menang sempurna.',
      notes: 'Intuisi: Game state yang memiliki Nim-sum = 0 adalah "Losing State". Strategi menangnya adalah selalu membuat langkah yang meninggalkan Nim-sum = 0 untuk lawan.',
      tags: 'cp,game-theory,nim,xor,grundy,cepat',
    },
    {
      title: 'Derangements (Kekacauan)',
      slug: 'derangements',
      categoryId: fastCategory.id,
      subcategory: 'Kombinatorika CP',
      equation: '!n = n! \\sum_{i=0}^{n} \\frac{(-1)^i}{i!} \\quad \\text{atau} \\quad D_n = (n-1)(D_{n-1} + D_{n-2})',
      description: 'Jumlah permutasi dimana TIDAK ADA SATUPUN elemen yang muncul pada posisi aslinya.',
      variables: JSON.stringify([
        { symbol: '!n \\text{ atau } D_n', definition: 'Subfaktorial atau Derangement dari n' }
      ]),
      units: '-',
      examples: 'Berapa cara 3 orang meletakkan topi, lalu mengambil topi secara acak namun tidak satupun mendapat topinya sendiri? $D_3 = 2 \\times (1 + 0) = 2$ cara.',
      notes: 'Intuisi: Relasi rekursif $D_n = (n-1)(D_{n-1} + D_{n-2})$ sangat gampang di-code dalam O(N) dengan DP.',
      tags: 'cp,derangement,permutasi,kombinatorika,dp,cepat',
    },
    {
      title: 'Prefix Sums 1D',
      slug: 'prefix-sums-1d',
      categoryId: fastCategory.id,
      subcategory: 'Struktur Data CP',
      equation: 'P[i] = P[i-1] + A[i] \\implies \\text{Sum}(L, R) = P[R] - P[L-1]',
      description: 'Trik dasar menghitung jumlah rentang / subarray (range sum query) berulang-kali dalam $O(1)$ sesudah $O(N)$ prekomputasi.',
      variables: JSON.stringify([
        { symbol: 'A', definition: 'Array asli (indeks 1-based disarankan)' },
        { symbol: 'P', definition: 'Array prefix sums' },
        { symbol: 'L, R', definition: 'Batas awal dan akhir query' }
      ]),
      units: '-',
      examples: 'Array = [2, 4, 1, 5]. Prefix = [2, 6, 7, 12]. Jumlah dari elemen index 2 ke 4 (4+1+5=10). Pakai prefix: $P[4] - P[1] = 12 - 2 = 10$. Cepat $O(1)$!',
      notes: 'Intuisi: Hitung kumulatif berjalan. Untuk mencari potongan, kurangi total ujung dengan total sebelum potongan dimulai.',
      tags: 'cp,prefix-sum,array,range-query,cepat',
    },
    {
      title: 'Prefix Sums 2D',
      slug: 'prefix-sums-2d',
      categoryId: fastCategory.id,
      subcategory: 'Struktur Data CP',
      equation: 'S(r_1, c_1, r_2, c_2) = P[r_2][c_2] - P[r_1-1][c_2] - P[r_2][c_1-1] + P[r_1-1][c_1-1]',
      description: 'Memperluas Prefix Sum ke matriks 2D untuk menghitung jumlahan elemen dalam persegi/subgrid dalam waktu $O(1)$.',
      variables: JSON.stringify([
        { symbol: 'P[i][j]', definition: 'Jumlah total subgrid dari (1,1) hingga (i,j)' },
        { symbol: '(r_1, c_1)', definition: 'Koordinat pojok kiri atas target' },
        { symbol: '(r_2, c_2)', definition: 'Koordinat pojok kanan bawah target' }
      ]),
      units: '-',
      examples: 'Berguna di soal memproses pixel gambar, heat map grid, atau mencari submatriks maksimum. Prekomputasi matriksnya adalah $P[i][j] = A[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]$.',
      notes: 'Intuisi: Konsep Inklusi-Eksklusi. Luas besar dikurangi luas potongan atas dan luas potongan kiri, lalu ditambah luasan yang tak sengaja terkurangi dua kali.',
      tags: 'cp,prefix-sum,2d,matrix,range-query,pie,cepat',
    },
    {
      title: 'Difference Array',
      slug: 'difference-array',
      categoryId: fastCategory.id,
      subcategory: 'Struktur Data CP',
      equation: 'D[i] = A[i] - A[i-1] \\implies \\text{Update}(L, R, V) = \\{D[L] \\mathrel{+}= V, D[R+1] \\mathrel{-}= V\\}',
      description: 'Struktur data ajaib kebalikan Prefix Sum. Berguna untuk menambahkan suatu nilai $V$ ke banyak elemen dari index $L$ sampai $R$ sekaligus hanya dalam $O(1)$ waktu.',
      variables: JSON.stringify([
        { symbol: 'D', definition: 'Difference array' },
        { symbol: 'A', definition: 'Array aslinya bisa didapat dengan di Prefix Sum-kan' },
        { symbol: 'V', definition: 'Nilai tambahan' }
      ]),
      units: '-',
      examples: 'Di CP soal "Berikan operasi penambahan nilai V ke rentang [L,R] Q kali!". Jika pakai looping $O(N\\cdot Q)$, pasti TLE (Time Limit Exceeded). Pakai array Difference cuma update batas pinggirnya $O(Q)$!',
      notes: 'Intuisi: Perubahan lokal hanya terjadi di batas L dan R. Di tengah-tengah rentang, "selisih" antar elemennya tetap sama. Di akhir operasi, pulihkan array asli dengan Prefix Sum.',
      tags: 'cp,difference-array,range-update,array,cepat',
    },
    {
      title: 'Kadane\'s Algorithm',
      slug: 'kadanes-algorithm',
      categoryId: fastCategory.id,
      subcategory: 'DP CP',
      equation: '\\text{local\\_max} = \\max(A[i], A[i] + \\text{local\\_max})',
      description: 'Algoritma $O(N)$ super elegan untuk menyelesaikan soal "Maximum Subarray Sum" (jumlah sub-deret bersebelahan maksimal).',
      variables: JSON.stringify([
        { symbol: 'A[i]', definition: 'Elemen array saat ini' },
        { symbol: 'local\\_max', definition: 'Total maksimum subarray yang harus berakhir di indeks i' }
      ]),
      units: '-',
      examples: 'Array = [-2, 1, -3, 4, -1, 2, 1, -5, 4]. Subarray maksimal adalah [4, -1, 2, 1] yang jumlahnya 6.',
      notes: 'Intuisi: Di setiap langkah, putuskan apakah lebih baik "menyambung" elemen baru ke subarray masa lalu, atau "membuang masa lalu" dan mulai subarray baru dari elemen itu sendiri.',
      tags: 'cp,dp,kadane,subarray,max,array,cepat',
    },
    {
      title: 'Floyd\'s Cycle Finding (Tortoise & Hare)',
      slug: 'floyds-cycle-finding',
      categoryId: fastCategory.id,
      subcategory: 'Algoritma Graph CP',
      equation: 't = f(t) \\quad \\text{dan} \\quad h = f(f(h))',
      description: 'Mendeteksi adanya siklus berputar (loop) pada LinkedList atau deret fungsional iteratif hanya dalam waktu $O(N)$ dan memori mutlak $O(1)$!',
      variables: JSON.stringify([
        { symbol: 't', definition: 'Tortoise (Penyu) - langkah 1 kali' },
        { symbol: 'h', definition: 'Hare (Kelinci) - langkah 2 kali' },
        { symbol: 'f(x)', definition: 'Fungsi langkah selanjutnya' }
      ]),
      units: '-',
      examples: 'Digunakan di masalah "Find the Duplicate Number" di array yang index dan valuenya seperti pointer. Jika $t == h$, berarti ada siklus!',
      notes: 'Intuisi: Kelinci berjalan 2x lipat lebih cepat. Jika lintasan berputar, si kelinci pasti akan "me-lap" (menyusul) si penyu dari belakang.',
      tags: 'cp,pointer,cycle,floyd,graph,list,cepat',
    },
    {
      title: 'Bitwise Check (Apakah Power of 2?)',
      slug: 'bitwise-power-of-two',
      categoryId: fastCategory.id,
      subcategory: 'Trik Bitwise CP',
      equation: '(n \\> 0) \\land (n \\ \\& \\ (n - 1)) == 0',
      description: 'Trik operator *Bitwise* 1 baris untuk mendeteksi apakah $n$ merupakan perpangkatan angka 2 (seperti 2, 4, 8, 16). Sangat cepat dan elegan!',
      variables: JSON.stringify([
        { symbol: 'n', definition: 'Bilangan integer (bulat)' },
        { symbol: '\\&', definition: 'Operator bitwise AND' }
      ]),
      units: '-',
      examples: 'Cek 8. Binernya `1000`. 8-1 = 7 yang binernya `0111`. $1000 \\ \\& \\ 0111 = 0000$ (Nol). Benar pangkat 2! Cek 10. `1010 & 1001 = 1000` (Bukan nol). Bukan pangkat 2!',
      notes: 'Intuisi: Bilangan power of 2 selalu punya hanya SATU bit `1` di biner. Jika dikurangi 1, bit `1` itu jadi `0` dan semua sisa dibelakangnya jadi `1`. Mem-AND kannya pasti mereset semua jadi 0.',
      tags: 'cp,bitwise,power-of-two,trick,cepat',
    },
    {
      title: 'Lucas\' Theorem (nCr mod Prima Kecil)',
      slug: 'lucas-theorem',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan CP',
      equation: '\\binom{n}{r} \\equiv \\prod_{i=0}^k \\binom{n_i}{r_i} \\pmod{p}',
      description: 'Untuk mencari kombinasi nCr di-modulo $p$. Digunakan jika $N$ sangat RAKSASA ($10^{18}$), TETAPI modulonya (p) sangat KECIL ($< 10^5$).',
      variables: JSON.stringify([
        { symbol: 'n_i, r_i', definition: 'Digit-digit representasi basis-$p$ dari bilangan n dan r' },
        { symbol: 'p', definition: 'Bilangan Prima (sebagai modulo)' }
      ]),
      units: '-',
      examples: 'Sering dipakai saat array prekomputasi faktorial tidak muat di memori karena $N$ gila-gilaan, tapi $p$ kecil. Ubah n dan r ke basis-$p$, lalu hitung kombinasinya digit per digit.',
      notes: 'Intuisi: Anggap ini "Binary Exponentiation" versi kombinatorika. Mengubah angka ke basis p menyederhanakan perhitungan kombinasi ke level digit.',
      tags: 'cp,lucas,kombinasi,modulo,raksasa,cepat',
    },
    {
      title: 'Diophantine Linear (Ax + By = C)',
      slug: 'diophantine-linear',
      categoryId: fastCategory.id,
      subcategory: 'Aljabar & Teori Bilangan CP',
      equation: 'C \\bmod \\gcd(A, B) == 0',
      description: 'Kondisi mutlak apakah persamaan $Ax + By = C$ memiliki solusi bilangan bulat $x$ dan $y$.',
      variables: JSON.stringify([
        { symbol: 'A, B', definition: 'Koefisien persamaan' },
        { symbol: 'C', definition: 'Hasil persamaan' }
      ]),
      units: '-',
      examples: '$2x + 4y = 5$. Karena $\\gcd(2,4)=2$, dan 5 tidak habis dibagi 2, mustahil persamaan ini punya solusi $x, y$ yang bulat!',
      notes: 'Intuisi: Kelipatan kombinasi langkah senilai A dan B hanya bisa mendarat di kelipatan FPB/GCD dari A dan B. Sering jadi kunci utama trik jebakan di soal CP.',
      tags: 'cp,diophantine,gcd,aljabar,persamaan,bulat,cepat',
    },
    {
      title: 'Digit Terakhir (Last Digit) Pangkat Raksasa',
      slug: 'last-digit-trick',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan CP',
      equation: 'A^B \\pmod{10}',
      description: 'Cara 1 detik mencari digit terakhir dari $A^B$ yang bilangannya tak terhingga. Cukup dengan mencari pola siklus (cycle) dari pangkat digit terakhir A.',
      variables: JSON.stringify([
        { symbol: 'A', definition: 'Basis angka' },
        { symbol: 'B', definition: 'Pangkat angka' }
      ]),
      units: '-',
      examples: 'Berapa digit terakhir $7^{2026}$? Digit terakhir 7 berulang tiap pangkat 4: (7, 9, 3, 1). $2026 \\bmod 4 = 2$. Maka pola kedua adalah 9!',
      notes: 'Intuisi: Angka apapun modulo 10 memiliki pola perulangan (siklus) pangkat maksimal sepanjang 4. Tinggal $B \\bmod 4$ untuk mendapat posisi siklusnya.',
      tags: 'cp,digit,pangkat,modulo-10,siklus,cepat',
    }
  ];

  for (const formula of cpFormulas) {
    await prisma.formula.upsert({
      where: { slug: formula.slug },
      update: formula,
      create: formula,
    });
  }

  console.log(`✅ Seeding Competitive Programming (CP) formulas completed successfully! Processed ${cpFormulas.length} formulas.`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
