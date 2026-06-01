import { prisma } from '@/lib/prisma';
import FormulaCard from '@/components/FormulaCard';
import SearchBar from '@/components/SearchBar';
import Link from 'next/link';
import { Calculator, Atom, Cpu, Zap } from 'lucide-react';

export default async function Dashboard() {
  const [categories, recentFormulas] = await Promise.all([
    prisma.category.findMany({ include: { _count: { select: { formulas: true } } } }),
    prisma.formula.findMany({ take: 6, orderBy: { createdAt: 'desc' }, include: { category: true } })
  ]);

  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case 'matematika': return <Calculator size={32} />;
      case 'fisika': return <Atom size={32} />;
      case 'machine-learning': return <Cpu size={32} />;
      case 'cara-cepat': return <Zap size={32} />;
      default: return <Calculator size={32} />;
    }
  };

  const getCategoryColor = (slug: string) => {
    switch (slug) {
      case 'matematika': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'fisika': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'machine-learning': return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
      case 'cara-cepat': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-primary bg-primary/10 border-primary/20';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <header className="mb-10 text-center md:text-left space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Selamat Datang di Formula Library</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Perpustakaan digital referensi rumus Matematika, Fisika, dan Machine Learning yang terorganisir dan mudah dipelajari.
        </p>
        <div className="pt-4 flex justify-center md:justify-start">
          <SearchBar />
        </div>
      </header>

      {/* Stats / Quick Links */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/category/${cat.slug}`}>
            <div className="p-6 border border-border rounded-2xl bg-card hover:shadow-md transition-all flex items-center gap-4">
              <div className={`p-4 rounded-xl border ${getCategoryColor(cat.slug)}`}>
                {getCategoryIcon(cat.slug)}
              </div>
              <div>
                <h2 className="text-xl font-bold">{cat.name}</h2>
                <p className="text-muted-foreground text-sm">{cat._count.formulas} Rumus Tersedia</p>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Recent Formulas */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Rumus Terbaru</h2>
          <Link href="/search" className="text-primary hover:underline text-sm font-medium">
            Lihat Semua &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentFormulas.map(formula => (
            <FormulaCard
              key={formula.id}
              id={formula.id}
              slug={formula.slug}
              title={formula.title}
              subcategory={formula.subcategory}
              equation={formula.equation}
            />
          ))}
        </div>
        {recentFormulas.length === 0 && (
          <p className="text-muted-foreground">Belum ada rumus yang ditambahkan.</p>
        )}
      </section>
    </div>
  );
}
