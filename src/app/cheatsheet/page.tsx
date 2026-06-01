import { prisma } from '@/lib/prisma';
import MathRenderer from '@/components/MathRenderer';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PrintButton from '@/components/PrintButton';

export default async function CheatSheetPage() {
  const categories = await prisma.category.findMany({
    include: {
      formulas: {
        orderBy: { title: 'asc' }
      }
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10">
      <div className="mb-6 print:hidden flex justify-between items-center">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Kembali
        </Link>
        
        <PrintButton />
      </div>

      <header className="mb-10 text-center border-b pb-6 print:border-b-2 print:border-black">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2 uppercase">Formula Cheat Sheet</h1>
        <p className="text-muted-foreground print:text-black">Ringkasan Rumus Penting - Formula Library</p>
      </header>

      <div className="space-y-12">
        {categories.map(category => (
          <section key={category.id} className="break-inside-avoid">
            <h2 className="text-2xl font-bold mb-4 text-primary print:text-black border-b border-border print:border-black/20 pb-2">
              {category.name}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.formulas.map(formula => (
                <div key={formula.id} className="p-4 bg-card border border-border rounded-lg print:border-black/30 print:shadow-none break-inside-avoid">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-sm print:text-xs">{formula.title}</h3>
                    {formula.subcategory && (
                      <span className="text-[10px] text-muted-foreground uppercase">{formula.subcategory}</span>
                    )}
                  </div>
                  <div className="py-2 text-center overflow-hidden">
                    <MathRenderer math={formula.equation} block={true} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2 print:line-clamp-none">
                    {formula.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
