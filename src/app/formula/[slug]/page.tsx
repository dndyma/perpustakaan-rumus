import { prisma } from '@/lib/prisma';
import MathRenderer from '@/components/MathRenderer';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Tag, Info } from 'lucide-react';
import FavoriteButton from '@/components/FavoriteButton';
import TextWithMath from '@/components/TextWithMath';

export default async function FormulaDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const formula = await prisma.formula.findUnique({
    where: { slug: resolvedParams.slug },
    include: { category: true }
  });

  if (!formula) {
    notFound();
  }

  const variables = formula.variables ? JSON.parse(formula.variables) : [];
  const units = formula.units ? (formula.units.startsWith('[') ? JSON.parse(formula.units) : formula.units) : null;
  const tags = formula.tags ? formula.tags.split(',').map(t => t.trim()) : [];

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft size={16} className="mr-2" />
        Kembali ke Beranda
      </Link>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Link href={`/category/${formula.category.slug}`}>
              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                {formula.category.name}
              </span>
            </Link>
            {formula.subcategory && (
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted px-3 py-1 rounded-full">
                {formula.subcategory}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-2">{formula.title}</h1>
        </div>
        <FavoriteButton 
          formula={{
            id: formula.id,
            slug: formula.slug,
            title: formula.title,
            subcategory: formula.subcategory,
            equation: formula.equation
          }} 
        />
      </div>

      {/* Main Equation Box */}
      <div className="bg-muted/30 border border-border rounded-2xl p-8 md:p-16 mb-10 flex justify-center items-center overflow-x-auto shadow-inner">
        <div className="text-xl md:text-3xl min-w-max">
          <MathRenderer math={formula.equation} block={true} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 border-b pb-2">
              <Info size={24} className="text-primary" />
              Penjelasan
            </h2>
            <div className="prose prose-slate prose-lg max-w-none">
              <p><TextWithMath text={formula.description} /></p>
            </div>
          </section>

          {formula.examples && (
            <section>
              <h2 className="text-2xl font-bold mb-4 border-b pb-2">Contoh Soal</h2>
              <div className="bg-muted/50 p-6 rounded-xl border border-border prose prose-slate max-w-none">
                <p className="whitespace-pre-wrap"><TextWithMath text={formula.examples} /></p>
              </div>
            </section>
          )}

          {formula.notes && (
            <section>
              <h2 className="text-2xl font-bold mb-4 border-b pb-2">Catatan Tambahan</h2>
              <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-xl prose prose-slate max-w-none">
                <p className="text-amber-900"><TextWithMath text={formula.notes} /></p>
              </div>
            </section>
          )}
        </div>

        <div className="space-y-8">
          <section className="bg-card border border-border p-6 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-4">Keterangan Variabel</h3>
            <ul className="space-y-3">
              {Array.isArray(variables) && variables.map((v: any, i: number) => (
                <li key={i} className="flex flex-col border-b border-border/50 pb-2 last:border-0 last:pb-0">
                  <span className="font-mono font-bold text-primary mb-1">
                    <MathRenderer math={v.symbol} />
                  </span>
                  <span className="text-sm text-muted-foreground">{v.definition}</span>
                </li>
              ))}
            </ul>
          </section>

          {units && (
            <section className="bg-card border border-border p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-lg mb-4">Satuan (SI)</h3>
              {Array.isArray(units) ? (
                <ul className="space-y-2">
                  {units.map((u: any, i: number) => (
                    <li key={i} className="flex justify-between text-sm">
                      <span className="font-mono font-medium">{u.symbol}</span>
                      <span className="text-muted-foreground text-right">{u.unit}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">{units}</p>
              )}
            </section>
          )}

          {tags.length > 0 && (
            <section>
              <h3 className="font-bold text-sm text-muted-foreground mb-3 flex items-center gap-2">
                <Tag size={14} /> Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span key={i} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
