import { prisma } from '@/lib/prisma';
import FormulaCard from '@/components/FormulaCard';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params;
  const category = await prisma.category.findUnique({
    where: { slug: resolvedParams.slug },
    include: {
      formulas: {
        orderBy: { title: 'asc' }
      }
    }
  });

  if (!category) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Kembali ke Beranda
        </Link>
      </div>

      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Kategori: {category.name}</h1>
        {category.description && (
          <p className="text-lg text-muted-foreground max-w-2xl">{category.description}</p>
        )}
      </header>

      {category.formulas.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.formulas.map((formula) => (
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
      ) : (
        <div className="bg-muted/30 border border-border rounded-xl p-10 text-center">
          <p className="text-muted-foreground">Belum ada rumus di kategori ini.</p>
        </div>
      )}
    </div>
  );
}
