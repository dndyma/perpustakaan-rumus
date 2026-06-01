import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding for Cara Cepat / Olimpiade...');

  // --- New Category ---
  const fastCategory = await prisma.category.upsert({
    where: { slug: 'cara-cepat' },
    update: {},
    create: { 
      name: 'Cara Cepat', 
      slug: 'cara-cepat', 
      description: 'Trik, intuisi, dan jalan pintas matematika yang sering digunakan pada Olimpiade Sains (OSN) dan UTBK.' 
    },
  });

  // --- Formulas ---
  const formulasToSeed = [
    {
      title: "Simon's Favorite Factoring Trick (SFFT)",
      slug: 'sfft',
      categoryId: fastCategory.id,
      subcategory: 'Teori Bilangan',
      equation: 'xy + ax + by = (x+b)(y+a) - ab',
      description: 'Trik memfaktorkan persamaan Diophantine non-linear yang sangat sering muncul di soal teori bilangan olimpiade untuk mencari solusi bilangan bulat (integer).',
      variables: JSON.stringify([
        { symbol: 'x, y', definition: 'Variabel bilangan bulat yang dicari' },
        { symbol: 'a, b', definition: 'Konstanta koefisien bilangan bulat' }
      ]),
      units: '-',
      examples: 'Selesaikan $xy + x + y = 5$. Tambahkan 1 ke kedua ruas: $xy + x + y + 1 = 6 \\implies (x+1)(y+1) = 6$. Karena $x,y$ integer, pasangan faktor dari 6 adalah $(1,6), (2,3)$, dst. Solusi didapat dengan sangat cepat!',
      notes: 'Intuisi: Buatlah bentuk perkalian $(x+b)(y+a)$ yang menghasilkan suku campuran $xy$, lalu kompensasikan kelebihan konstantanya.',
      tags: 'olimpiade,sfft,pemfaktoran,aljabar,teori-bilangan,cepat',
    },
    {
      title: 'Ketaksamaan AM-GM',
      slug: 'am-gm-inequality',
      categoryId: fastCategory.id,
      subcategory: 'Aljabar',
      equation: '\\frac{x_1 + x_2 + ... + x_n}{n} \\geq \\sqrt[n]{x_1 x_2 ... x_n}',
      description: 'Rata-rata aritmatika selalu lebih besar atau sama dengan rata-rata geometrik. Syaratnya: semua bilangan harus non-negatif.',
      variables: JSON.stringify([
        { symbol: 'x_i', definition: 'Bilangan real non-negatif' },
        { symbol: 'n', definition: 'Jumlah total bilangan' }
      ]),
      units: '-',
      examples: 'Berapa nilai minimum dari $x + \\frac{1}{x}$ untuk $x > 0$? Menggunakan AM-GM:\n\n$\\frac{x + 1/x}{2} \\geq \\sqrt{x \\cdot \\frac{1}{x}} = 1$\n\nJadi, nilai minimumnya adalah 2!',
      notes: 'Intuisi: Senjata andalan paling maut di olimpiade untuk mencari nilai maksimum / minimum dari suatu fungsi pecahan tanpa perlu menggunakan turunan Kalkulus yang panjang.',
      tags: 'olimpiade,am-gm,ketaksamaan,aljabar,minimum,maksimum,cepat',
    },
    {
      title: 'Shoelace Formula (Rumus Tali Sepatu)',
      slug: 'shoelace-formula',
      categoryId: fastCategory.id,
      subcategory: 'Geometri',
      equation: 'A = \\frac{1}{2} |(x_1 y_2 + x_2 y_3 + ... + x_n y_1) - (y_1 x_2 + y_2 x_3 + ... + y_n x_1)|',
      description: 'Cara super cepat mencari luas poligon sembarang pada bidang kartesius hanya dengan mengetahui koordinat titik sudutnya.',
      variables: JSON.stringify([
        { symbol: 'A', definition: 'Luas area poligon' },
        { symbol: '(x_i, y_i)', definition: 'Koordinat titik sudut ke-i (harus terurut melingkar)' }
      ]),
      units: '-',
      examples: 'Jika titik segitiga adalah $(1,1), (4,1)$, dan $(1,5)$:\n\n$A = \\frac{1}{2} | (1\\cdot1 + 4\\cdot5 + 1\\cdot1) - (1\\cdot4 + 1\\cdot1 + 5\\cdot1) |$\n$A = \\frac{1}{2} | (1+20+1) - (4+1+5) |$\n$A = \\frac{1}{2} | 22 - 10 | = 6$.',
      notes: 'Intuisi: Menyusun koordinatnya ke bawah seperti menalikan tali sepatu bersilang (kali silang kanan dikurangi kali silang kiri). Titik HARUS diurutkan searah atau berlawanan arah jarum jam (jangan acak).',
      tags: 'olimpiade,geometri,shoelace,luas,poligon,kartesius,cepat',
    },
    {
      title: 'Deret Teleskopik (Telescoping Sum)',
      slug: 'telescoping-sum',
      categoryId: fastCategory.id,
      subcategory: 'Kombinatorika & Aljabar',
      equation: '\\sum_{k=1}^{n} \\frac{1}{k(k+1)} = 1 - \\frac{1}{n+1}',
      description: 'Teknik menjumlahkan pecahan berpola panjang dengan cara memecahnya sehingga suku-suku di tengah saling menghilangkan (cancel out).',
      variables: JSON.stringify([
        { symbol: 'k', definition: 'Indeks deret' },
        { symbol: 'n', definition: 'Batas akhir deret' }
      ]),
      units: '-',
      examples: 'Selesaikan: $\\frac{1}{1\\cdot2} + \\frac{1}{2\\cdot3} + ... + \\frac{1}{99\\cdot100}$\n\n$= (\\frac{1}{1} - \\frac{1}{2}) + (\\frac{1}{2} - \\frac{1}{3}) + ... + (\\frac{1}{99} - \\frac{1}{100})$\n\nSemua bilangan tengah saling coret, menyisakan $1 - \\frac{1}{100} = \\frac{99}{100}$.',
      notes: 'Intuisi: Jika melihat pola deret pecahan yang pembaginya adalah perkalian berurutan, pecah menggunakan fraksi parsial $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$. Layaknya teleskop bajak laut yang bisa dilipat memendek!',
      tags: 'olimpiade,deret,teleskopik,pecahan,aljabar,cepat',
    },
    {
      title: 'Teorema Vieta (Akar Persamaan Kuadrat Lanjutan)',
      slug: 'vieta-lanjutan',
      categoryId: fastCategory.id,
      subcategory: 'Aljabar',
      equation: 'x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = \\left(-\\frac{b}{a}\\right)^2 - 2\\left(\\frac{c}{a}\\right)',
      description: 'Pintasan wajib olimpiade untuk mencari operasi jumlah kuadrat atau pangkat tiga dari akar-akar polinomial tanpa pernah mencari nilai akar ($x_1$ dan $x_2$) itu sendiri.',
      variables: JSON.stringify([
        { symbol: 'x_1, x_2', definition: 'Akar-akar dari persamaan ax^2 + bx + c = 0' }
      ]),
      units: '-',
      examples: 'Akar dari $x^2 - 5x + 6 = 0$. Cari $x_1^2 + x_2^2$ tanpa memfaktorkan!\n\n$(x_1+x_2) = \\frac{-(-5)}{1} = 5$.\n$(x_1 \\cdot x_2) = \\frac{6}{1} = 6$.\nMaka, $5^2 - 2(6) = 25 - 12 = 13$.',
      notes: 'Intuisi: Ekspansi aljabar $(x_1 + x_2)^2$. Sifat simetris pada akar ini jauh lebih ampuh untuk bentuk polinomial pangkat 3 atau lebih.',
      tags: 'olimpiade,vieta,akar,kuadrat,aljabar,cepat',
    },
    {
      title: 'Teorema Pick (Pick\'s Theorem)',
      slug: 'picks-theorem',
      categoryId: fastCategory.id,
      subcategory: 'Geometri Diskrit',
      equation: 'A = I + \\frac{B}{2} - 1',
      description: 'Rumus ajaib untuk menghitung luas poligon sembarang dengan sudut-sudut yang terletak tepat pada titik grid/koordinat bilangan bulat (titik lattice).',
      variables: JSON.stringify([
        { symbol: 'A', definition: 'Luas poligon' },
        { symbol: 'I', definition: 'Interior: Jumlah titik grid di dalam poligon' },
        { symbol: 'B', definition: 'Boundary: Jumlah titik grid di batas pinggir (garis) poligon' }
      ]),
      units: '-',
      examples: 'Sebuah poligon di kertas berpetak memiliki $B=5$ titik di batas pinggirnya dan $I=3$ titik di bagian dalamnya. \n\nLuas = $3 + \\frac{5}{2} - 1 = 4.5$ satuan persegi.',
      notes: 'Intuisi: Rumus ini sering muncul di soal UTBK atau soal tipe pola geometri unik. Sangat menghemat waktu karena tidak perlu membagi bangun ke bentuk-bentuk luasan kecil.',
      tags: 'olimpiade,geometri,pick,grid,luas,cepat',
    }
  ];

  for (const formula of formulasToSeed) {
    await prisma.formula.upsert({
      where: { slug: formula.slug },
      update: formula,
      create: formula,
    });
  }

  console.log(`✅ Seeding Cara Cepat completed successfully! Processed ${formulasToSeed.length} formulas.`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
