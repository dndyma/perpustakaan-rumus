import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // --- Categories ---
  const mathCategory = await prisma.category.upsert({
    where: { slug: 'matematika' },
    update: {},
    create: { name: 'Matematika', slug: 'matematika', description: 'Kumpulan rumus Matematika dasar hingga tingkat lanjut.' },
  });

  const physicsCategory = await prisma.category.upsert({
    where: { slug: 'fisika' },
    update: {},
    create: { name: 'Fisika', slug: 'fisika', description: 'Kumpulan rumus Fisika mulai dari mekanika hingga kuantum.' },
  });

  const mlCategory = await prisma.category.upsert({
    where: { slug: 'machine-learning' },
    update: {},
    create: { name: 'Machine Learning', slug: 'machine-learning', description: 'Kumpulan algoritma, fungsi aktivasi, loss function, dan formula ML.' },
  });

  // --- Formulas ---
  const formulasToSeed = [
    // MACHINE LEARNING
    {
      title: 'Mean Squared Error (MSE)',
      slug: 'mean-squared-error',
      categoryId: mlCategory.id,
      subcategory: 'Loss Function',
      equation: 'J(\\theta) = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2',
      description: 'MSE mengukur rata-rata dari kuadrat kesalahan (selisih) antara nilai prediksi dan nilai aktual. Sering digunakan pada regresi.',
      variables: JSON.stringify([
        { symbol: 'n', definition: 'Jumlah sampel (data)' },
        { symbol: 'y_i', definition: 'Nilai aktual/target' },
        { symbol: '\\hat{y}_i', definition: 'Nilai prediksi' }
      ]),
      units: 'Tidak bersatuan (bergantung pada variabel yang diukur)',
      examples: 'Jika nilai aktual [2, 4] dan prediksi [1, 5], maka MSE = ((2-1)^2 + (4-5)^2) / 2 = (1 + 1)/2 = 1.',
      notes: 'Sangat sensitif terhadap outlier (pencilan) karena kesalahannya dikuadratkan.',
      tags: 'ml,loss,error,regresi,mse',
    },
    {
      title: 'Binary Cross-Entropy (Log Loss)',
      slug: 'binary-cross-entropy',
      categoryId: mlCategory.id,
      subcategory: 'Loss Function',
      equation: 'L = -\\frac{1}{n} \\sum_{i=1}^{n} \\left[ y_i \\log(\\hat{y}_i) + (1 - y_i) \\log(1 - \\hat{y}_i) \\right]',
      description: 'Fungsi biaya yang digunakan secara luas untuk klasifikasi biner. Menghukum probabilitas yang diprediksi jauh dari label yang sebenarnya.',
      variables: JSON.stringify([
        { symbol: 'y_i', definition: 'Kelas sebenarnya (0 atau 1)' },
        { symbol: '\\hat{y}_i', definition: 'Probabilitas prediksi kelas positif' }
      ]),
      units: 'Skalar',
      examples: 'Sangat umum dipasangkan dengan fungsi aktivasi Sigmoid di lapisan output untuk klasifikasi biner.',
      notes: 'Penting untuk menggunakan log natural (ln) untuk stabilitas numerik.',
      tags: 'ml,loss,classification,cross-entropy,log-loss',
    },
    {
      title: 'Sigmoid Activation Function',
      slug: 'sigmoid-activation',
      categoryId: mlCategory.id,
      subcategory: 'Activation Function',
      equation: '\\sigma(x) = \\frac{1}{1 + e^{-x}}',
      description: 'Fungsi Sigmoid memetakan bilangan real apa pun ke nilai dalam rentang (0, 1), membuatnya berguna untuk memprediksi probabilitas.',
      variables: JSON.stringify([
        { symbol: 'x', definition: 'Input linear dari neuron' },
        { symbol: 'e', definition: 'Bilangan Euler (≈ 2.718)' }
      ]),
      units: '-',
      examples: 'Jika x = 0, maka Sigmoid(0) = 1 / (1 + 1) = 0.5.',
      notes: 'Rentang fungsi [0,1]. Memiliki kelemahan "vanishing gradient" untuk nilai x yang sangat besar/kecil.',
      tags: 'ml,activation,sigmoid,neural-network',
    },
    {
      title: 'Softmax Function',
      slug: 'softmax-function',
      categoryId: mlCategory.id,
      subcategory: 'Activation Function',
      equation: '\\sigma(\\mathbf{z})_i = \\frac{e^{z_i}}{\\sum_{j=1}^{K} e^{z_j}}',
      description: 'Softmax adalah generalisasi dari fungsi sigmoid untuk klasifikasi multikelas. Ini menormalkan vektor nilai riil K menjadi distribusi probabilitas yang jumlahnya 1.',
      variables: JSON.stringify([
        { symbol: 'z_i', definition: 'Nilai logit untuk kelas i' },
        { symbol: 'K', definition: 'Jumlah total kelas' }
      ]),
      units: '-',
      examples: 'Biasa digunakan pada lapisan akhir dari neural network untuk klasifikasi multi-kelas (misal pengenalan angka MNIST).',
      notes: 'Jumlah semua output Softmax selalu persis 1.',
      tags: 'ml,activation,softmax,probability,classification',
    },
    {
      title: 'Rectified Linear Unit (ReLU)',
      slug: 'relu-activation',
      categoryId: mlCategory.id,
      subcategory: 'Activation Function',
      equation: 'f(x) = \\max(0, x)',
      description: 'ReLU adalah fungsi aktivasi yang mengembalikan input jika bernilai positif, dan 0 jika negatif.',
      variables: JSON.stringify([
        { symbol: 'x', definition: 'Input atau jumlah bobot (weighted sum)' }
      ]),
      units: '-',
      examples: 'ReLU(5) = 5. ReLU(-3) = 0.',
      notes: 'Merupakan fungsi aktivasi paling populer di Deep Learning karena mencegah vanishing gradient (gradient = 1 untuk x > 0).',
      tags: 'ml,activation,relu,deep-learning',
    },
    {
      title: 'Gradient Descent Update Rule',
      slug: 'gradient-descent',
      categoryId: mlCategory.id,
      subcategory: 'Optimization',
      equation: '\\theta_{j} := \\theta_{j} - \\alpha \\frac{\\partial}{\\partial \\theta_{j}} J(\\theta)',
      description: 'Gradient descent adalah algoritma optimasi iteratif untuk menemukan minimum lokal dari suatu fungsi diferensiabel.',
      variables: JSON.stringify([
        { symbol: '\\theta_j', definition: 'Parameter (bobot/bias)' },
        { symbol: '\\alpha', definition: 'Learning Rate' },
        { symbol: 'J(\\theta)', definition: 'Cost function' }
      ]),
      units: '-',
      examples: 'Model akan terus memperbarui parameter yang berlawanan dengan arah gradien kurva cost function.',
      notes: 'Pemilihan nilai learning rate sangat penting. Terlalu besar menyebabkan divergensi, terlalu kecil konvergensinya sangat lambat.',
      tags: 'ml,optimization,gradient-descent,learning,weights',
    },
    {
      title: 'Normal Equation (Linear Regression)',
      slug: 'normal-equation',
      categoryId: mlCategory.id,
      subcategory: 'Regression',
      equation: '\\theta = (X^T X)^{-1} X^T y',
      description: 'Metode tertutup (analytical solution) untuk mencari parameter theta optimal pada Regresi Linear secara instan tanpa iterasi.',
      variables: JSON.stringify([
        { symbol: 'X', definition: 'Matriks fitur (desain matriks)' },
        { symbol: 'y', definition: 'Vektor target' },
        { symbol: '\\theta', definition: 'Vektor parameter optimal' }
      ]),
      units: '-',
      examples: 'Solusi matematis yang secara matematis memberikan error (MSE) bernilai minimum.',
      notes: 'Perhitungan ini melibatkan pembalikan (invers) matriks. Jika jumlah fitur sangat besar (>10,000), ini akan sangat lambat (O(n^3)).',
      tags: 'ml,regression,normal-equation,matrix',
    },
    {
      title: 'Support Vector Machine (SVM) Cost',
      slug: 'svm-cost',
      categoryId: mlCategory.id,
      subcategory: 'Classification',
      equation: '\\min_{w, b} \\frac{1}{2} ||w||^2 + C \\sum_{i=1}^{n} \\max(0, 1 - y_i (w^T x_i + b))',
      description: 'Objektif fungsi dari SVM. Tujuan pertama untuk memaksimalkan margin, tujuan kedua meminimalkan misklasifikasi.',
      variables: JSON.stringify([
        { symbol: 'w', definition: 'Vektor bobot' },
        { symbol: 'b', definition: 'Bias' },
        { symbol: 'C', definition: 'Parameter regularisasi/Penalti' },
        { symbol: 'y_i', definition: 'Label kelas aktual (-1 atau 1)' }
      ]),
      units: '-',
      examples: 'SVM mencari margin pemisah paling lebar di antara dua kelas.',
      notes: 'Parameter C besar = penalti besar untuk misklasifikasi (margin sempit). C kecil = margin lebih lebar.',
      tags: 'ml,svm,classification,margin,hinge-loss',
    },
    {
      title: 'K-Means Clustering Objective',
      slug: 'kmeans-objective',
      categoryId: mlCategory.id,
      subcategory: 'Clustering',
      equation: 'J = \\sum_{j=1}^{K} \\sum_{i \\in S_j} || x_i - \\mu_j ||^2',
      description: 'Fungsi objektif (Inertia/WCSS) untuk mengukur seberapa rapat cluster pada algoritma K-Means.',
      variables: JSON.stringify([
        { symbol: 'K', definition: 'Jumlah cluster' },
        { symbol: 'x_i', definition: 'Titik data ke-i' },
        { symbol: '\\mu_j', definition: 'Centroid untuk cluster j' }
      ]),
      units: '-',
      examples: 'Algoritma iteratif K-Means secara matematis berusaha meminimalkan nilai J ini.',
      notes: 'Hanya menjamin konvergensi lokal, sering dijalankan beberapa kali (n_init) secara acak.',
      tags: 'ml,clustering,unsupervised,kmeans,wcss',
    },
    {
      title: 'Principal Component Analysis (PCA)',
      slug: 'pca-projection',
      categoryId: mlCategory.id,
      subcategory: 'Dimensionality Reduction',
      equation: 'Z = X W_k',
      description: 'Proyeksi data ke ruang dimensi yang lebih rendah untuk reduksi dimensi sambil mempertahankan variansi semaksimal mungkin.',
      variables: JSON.stringify([
        { symbol: 'X', definition: 'Data tersentralisasi (N x D)' },
        { symbol: 'W_k', definition: 'Matriks dari k Eigenvector teratas (D x k)' },
        { symbol: 'Z', definition: 'Data pada ruang reduksi (N x k)' }
      ]),
      units: '-',
      examples: 'PCA membantu visualisasi data 100 dimensi menjadi hanya 2D atau 3D sehingga dapat diamati polanya.',
      notes: 'Matriks eigen didapat dari eigendecomposition matriks kovarians atau SVD.',
      tags: 'ml,pca,dimensionality-reduction,unsupervised',
    },

    // FISIKA DASAR
    {
      title: 'Kecepatan Rata-Rata (Kinematika)',
      slug: 'kecepatan-rata-rata',
      categoryId: physicsCategory.id,
      subcategory: 'Kinematika',
      equation: 'v = \\frac{\\Delta x}{\\Delta t}',
      description: 'Kecepatan rata-rata didefinisikan sebagai perpindahan dibagi dengan selang waktu terjadinya perpindahan tersebut.',
      variables: JSON.stringify([
        { symbol: 'v', definition: 'Kecepatan rata-rata' },
        { symbol: '\\Delta x', definition: 'Perpindahan total' },
        { symbol: '\\Delta t', definition: 'Selang waktu total' }
      ]),
      units: JSON.stringify([
        { symbol: 'v', unit: 'm/s' },
        { symbol: '\\Delta x', unit: 'm' },
        { symbol: '\\Delta t', unit: 's' }
      ]),
      examples: 'Benda berpindah sejauh 10 meter dalam waktu 2 detik. v = 10/2 = 5 m/s.',
      notes: 'Berbeda dengan kelajuan, kecepatan mementingkan arah perpindahan (besaran vektor).',
      tags: 'fisika,kinematika,kecepatan,gerak',
    },
    {
      title: 'Persamaan GLBB (Posisi)',
      slug: 'glbb-posisi',
      categoryId: physicsCategory.id,
      subcategory: 'Kinematika',
      equation: 's = v_0 t + \\frac{1}{2} a t^2',
      description: 'Menghitung jarak atau posisi benda yang mengalami gerak dengan percepatan konstan (Gerak Lurus Berubah Beraturan).',
      variables: JSON.stringify([
        { symbol: 's', definition: 'Jarak yang ditempuh' },
        { symbol: 'v_0', definition: 'Kecepatan awal' },
        { symbol: 'a', definition: 'Percepatan benda' },
        { symbol: 't', definition: 'Waktu' }
      ]),
      units: JSON.stringify([
        { symbol: 's', unit: 'm' },
        { symbol: 'v_0', unit: 'm/s' },
        { symbol: 'a', unit: 'm/s²' },
        { symbol: 't', unit: 's' }
      ]),
      examples: 'Jika benda jatuh bebas dari diam (v_0 = 0) dengan gravitasi a=9.8 m/s² selama 2s, maka s = 0.5 * 9.8 * 2² = 19.6 m.',
      notes: 'Gunakan tanda percepatan (a) positif jika dipercepat, dan negatif jika diperlambat.',
      tags: 'fisika,kinematika,glbb,gerak,percepatan',
    },
    {
      title: 'Persamaan GLBB (Kecepatan terhadap Jarak)',
      slug: 'glbb-kecepatan-jarak',
      categoryId: physicsCategory.id,
      subcategory: 'Kinematika',
      equation: 'v^2 = v_0^2 + 2 a s',
      description: 'Digunakan saat waktu (t) tidak diketahui namun jarak (s) dan percepatan (a) diketahui.',
      variables: JSON.stringify([
        { symbol: 'v', definition: 'Kecepatan akhir' },
        { symbol: 'v_0', definition: 'Kecepatan awal' },
        { symbol: 'a', definition: 'Percepatan' },
        { symbol: 's', definition: 'Jarak' }
      ]),
      units: '',
      examples: 'Sebuah mobil direm dari 20 m/s hingga berhenti dengan percepatan -2 m/s². 0 = 400 + 2(-2)s => 4s = 400 => s = 100 m.',
      notes: 'Sangat praktis untuk masalah rem atau jatuh bebas tanpa mementingkan aspek waktu.',
      tags: 'fisika,kinematika,kecepatan,glbb',
    },
    {
      title: 'Hukum Gravitasi Universal Newton',
      slug: 'hukum-gravitasi-newton',
      categoryId: physicsCategory.id,
      subcategory: 'Dinamika',
      equation: 'F = G \\frac{m_1 m_2}{r^2}',
      description: 'Setiap benda bermassa menarik benda bermassa lain dengan gaya yang sebanding dengan massa mereka dan berbanding terbalik dengan kuadrat jaraknya.',
      variables: JSON.stringify([
        { symbol: 'F', definition: 'Gaya gravitasi' },
        { symbol: 'G', definition: 'Konstanta gravitasi universal (6.674×10⁻¹¹)' },
        { symbol: 'm_1, m_2', definition: 'Massa benda pertama dan kedua' },
        { symbol: 'r', definition: 'Jarak antar pusat massa' }
      ]),
      units: JSON.stringify([
        { symbol: 'F', unit: 'Newton (N)' },
        { symbol: 'm', unit: 'kg' },
        { symbol: 'r', unit: 'm' }
      ]),
      examples: 'Bulan berevolusi mengitari bumi karena ditahan oleh sentripetal gaya gravitasi ini.',
      notes: 'Jarak r harus diukur dari pusat benda, bukan dari permukaan.',
      tags: 'fisika,dinamika,newton,gravitasi,gaya',
    },
    {
      title: 'Gaya Gesek Kinetik',
      slug: 'gaya-gesek-kinetik',
      categoryId: physicsCategory.id,
      subcategory: 'Dinamika',
      equation: 'f_k = \\mu_k N',
      description: 'Gaya yang menahan gerak relatif dua permukaan yang bersentuhan ketika saling bergerak.',
      variables: JSON.stringify([
        { symbol: 'f_k', definition: 'Gaya gesek kinetik' },
        { symbol: '\\mu_k', definition: 'Koefisien gesek kinetik' },
        { symbol: 'N', definition: 'Gaya Normal' }
      ]),
      units: JSON.stringify([
        { symbol: 'f', unit: 'Newton (N)' }
      ]),
      examples: 'Mendorong meja di lantai kasar. Semakin berat meja (N besar), semakin besar f_k.',
      notes: 'Nilai gesekan selalu berlawanan arah dengan arah gerak benda.',
      tags: 'fisika,dinamika,gesek,gaya',
    },
    {
      title: 'Gaya Sentripetal (Gerak Melingkar)',
      slug: 'gaya-sentripetal',
      categoryId: physicsCategory.id,
      subcategory: 'Dinamika',
      equation: 'F_s = m \\frac{v^2}{r}',
      description: 'Gaya yang membuat benda tetap bergerak dalam lintasan melingkar. Selalu mengarah ke pusat lingkaran.',
      variables: JSON.stringify([
        { symbol: 'F_s', definition: 'Gaya Sentripetal' },
        { symbol: 'm', definition: 'Massa benda' },
        { symbol: 'v', definition: 'Kecepatan linear tangensial' },
        { symbol: 'r', definition: 'Jari-jari lintasan' }
      ]),
      units: JSON.stringify([
        { symbol: 'F_s', unit: 'Newton (N)' }
      ]),
      examples: 'Menikung di jalan (gaya gesek ban yang berfungsi sebagai gaya sentripetal).',
      notes: 'Ini bukan gaya "baru", melainkan total dari gaya-gaya yang mengarah ke pusat rotasi.',
      tags: 'fisika,dinamika,melingkar,sentripetal',
    },
    {
      title: 'Usaha (Work)',
      slug: 'usaha-fisika',
      categoryId: physicsCategory.id,
      subcategory: 'Energi',
      equation: 'W = F \\cdot s \\cos(\\theta)',
      description: 'Usaha yang dilakukan oleh gaya konstan terhadap benda sejauh s.',
      variables: JSON.stringify([
        { symbol: 'W', definition: 'Usaha' },
        { symbol: 'F', definition: 'Gaya' },
        { symbol: 's', definition: 'Perpindahan' },
        { symbol: '\\theta', definition: 'Sudut vektor gaya dan perpindahan' }
      ]),
      units: JSON.stringify([
        { symbol: 'W', unit: 'Joule (J)' }
      ]),
      examples: 'Gaya 5N searah (theta=0) memindahkan sejauh 10m. W = 50 J.',
      notes: 'Gaya tegak lurus (cos 90 = 0) tidak melakukan usaha.',
      tags: 'fisika,usaha,energi,gaya',
    },
    {
      title: 'Kekekalan Energi Mekanik',
      slug: 'kekekalan-energi',
      categoryId: physicsCategory.id,
      subcategory: 'Energi',
      equation: 'E_{k1} + E_{p1} = E_{k2} + E_{p2}',
      description: 'Hukum yang menyatakan bahwa total energi kinetik dan potensial benda bebas dari gaya non-konservatif selalu tetap.',
      variables: JSON.stringify([
        { symbol: 'E_k', definition: 'Energi Kinetik' },
        { symbol: 'E_p', definition: 'Energi Potensial' }
      ]),
      units: JSON.stringify([
        { symbol: 'E', unit: 'Joule (J)' }
      ]),
      examples: 'Koin jatuh bebas: Ep maksimum terkonversi menjadi Ek maksimum di lantai.',
      notes: 'Gagal jika ada gaya gesek atau udara (dissipasi energi).',
      tags: 'fisika,energi,kekekalan,mekanik',
    },
    {
      title: 'Impuls',
      slug: 'impuls',
      categoryId: physicsCategory.id,
      subcategory: 'Momentum',
      equation: 'I = F \\cdot \\Delta t = \\Delta p',
      description: 'Gaya yang dikerjakan dalam selang waktu tertentu, yang juga setara dengan perubahan momentum benda.',
      variables: JSON.stringify([
        { symbol: 'I', definition: 'Impuls' },
        { symbol: 'F', definition: 'Gaya rata-rata' },
        { symbol: '\\Delta t', definition: 'Lama kontak gaya' },
        { symbol: '\\Delta p', definition: 'Perubahan Momentum' }
      ]),
      units: JSON.stringify([
        { symbol: 'I', unit: 'N·s' }
      ]),
      examples: 'Kontak pemukul bola golf: makin lama nempel di stik (waktu t), dorongannya (momentum) makin besar.',
      notes: 'Penting dalam desain helm (memperpanjang Delta t untuk mengurangi Gaya F mematikan saat tabrakan).',
      tags: 'fisika,momentum,impuls,tumbukan',
    },
    {
      title: 'Hukum Coulomb (Listrik Statis)',
      slug: 'hukum-coulomb',
      categoryId: physicsCategory.id,
      subcategory: 'Listrik Statis',
      equation: 'F = k \\frac{|q_1 q_2|}{r^2}',
      description: 'Gaya tarik-menarik atau tolak-menolak antara dua muatan listrik statis.',
      variables: JSON.stringify([
        { symbol: 'F', definition: 'Gaya Coulomb' },
        { symbol: 'k', definition: 'Konstanta Coulomb (9×10⁹)' },
        { symbol: 'q_1, q_2', definition: 'Muatan pertama dan kedua' },
        { symbol: 'r', definition: 'Jarak pisah kedua muatan' }
      ]),
      units: JSON.stringify([
        { symbol: 'F', unit: 'Newton (N)' },
        { symbol: 'q', unit: 'Coulomb (C)' }
      ]),
      examples: 'Muatan sejenis (misal + dan +) akan menghasilkan gaya tolak menolak.',
      notes: 'Identik dengan bentuk rumus gravitasi, namun Coulomb jauh lebih kuat dan bisa menolak.',
      tags: 'fisika,listrik,statis,coulomb,muatan',
    },
    {
      title: 'Hukum Ohm (Listrik Dinamis)',
      slug: 'hukum-ohm',
      categoryId: physicsCategory.id,
      subcategory: 'Listrik Dinamis',
      equation: 'V = I \\cdot R',
      description: 'Hukum yang menghubungkan Tegangan (Voltage), Arus (Current), dan Hambatan (Resistance) pada sirkuit linear.',
      variables: JSON.stringify([
        { symbol: 'V', definition: 'Tegangan listrik (Beda Potensial)' },
        { symbol: 'I', definition: 'Kuat arus listrik' },
        { symbol: 'R', definition: 'Hambatan listrik' }
      ]),
      units: JSON.stringify([
        { symbol: 'V', unit: 'Volt (V)' },
        { symbol: 'I', unit: 'Ampere (A)' },
        { symbol: 'R', unit: 'Ohm (Ω)' }
      ]),
      examples: 'Lampu resistor 4 Ohm dialiri tegangan 12V akan menarik arus 3 Ampere.',
      notes: 'Ohm hanya berlaku untuk komponen ohmik murni, bukan semikonduktor (LED/Diode).',
      tags: 'fisika,listrik,dinamis,tegangan,arus,ohm,hambatan',
    },
    {
      title: 'Persamaan Gas Ideal',
      slug: 'gas-ideal',
      categoryId: physicsCategory.id,
      subcategory: 'Termodinamika',
      equation: 'P V = n R T',
      description: 'Persamaan keadaan sistem gas yang memodelkan sifat makroskopik dari gas ideal.',
      variables: JSON.stringify([
        { symbol: 'P', definition: 'Tekanan gas' },
        { symbol: 'V', definition: 'Volume gas' },
        { symbol: 'n', definition: 'Jumlah mol' },
        { symbol: 'R', definition: 'Konstanta gas umum (8.314 J/(mol·K))' },
        { symbol: 'T', definition: 'Suhu mutlak' }
      ]),
      units: JSON.stringify([
        { symbol: 'P', unit: 'Pascal (Pa)' },
        { symbol: 'V', unit: 'm³' },
        { symbol: 'T', unit: 'Kelvin (K)' }
      ]),
      examples: 'Pemanasan balon gas (V tetap) menyebabkan T membesar, sehingga tekanan P juga ikut besar dan bisa pecah.',
      notes: 'Suhu (T) selalu wajib menggunakan satuan Kelvin!',
      tags: 'fisika,termodinamika,gas,ideal,tekanan,suhu',
    }
  ];

  for (const formula of formulasToSeed) {
    await prisma.formula.upsert({
      where: { slug: formula.slug },
      update: formula,
      create: formula,
    });
  }

  console.log(`✅ Seeding completed successfully! Processed ${formulasToSeed.length} new formulas.`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
