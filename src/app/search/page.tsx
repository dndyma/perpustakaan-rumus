import { prisma } from '@/lib/prisma';
import FormulaCard from '@/components/FormulaCard';
import SearchBar from '@/components/SearchBar';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q : '';

  const results = query
    ? await prisma.formula.findMany({
        where: {
          OR: [
            { title: { contains: query } },
            { description: { contains: query } },
            { tags: { contains: query } },
            { subcategory: { contains: query } },
          ],
        },
        include: { category: true },
      })
    : [];

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Kembali ke Beranda
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-6">Pencarian Rumus</h1>
      
      <div className="mb-10 max-w-xl">
        <SearchBar />
      </div>

      {query && (
        <div className="mb-6">
          <p className="text-muted-foreground">
            Hasil pencarian untuk: <span className="font-semibold text-foreground">"{query}"</span>
          </p>
        </div>
      )}

      {query && results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((formula) => (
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
      ) : query ? (
        <div className="bg-muted/30 border border-border rounded-xl p-10 text-center">
          <p className="text-muted-foreground">Tidak ditemukan rumus yang cocok dengan pencarian Anda.</p>
        </div>
      ) : (
        <div className="bg-muted/30 border border-border rounded-xl p-10 text-center">
          <p className="text-muted-foreground">Ketik kata kunci di atas untuk mulai mencari.</p>
        </div>
      )}
    </div>
  );
}
