import Link from 'next/link';
import MathRenderer from './MathRenderer';

interface FormulaCardProps {
  id: string;
  slug: string;
  title: string;
  subcategory: string | null;
  equation: string;
}

export default function FormulaCard({ slug, title, subcategory, equation }: FormulaCardProps) {
  return (
    <Link href={`/formula/${slug}`}>
      <div className="group border border-border rounded-xl p-5 hover:shadow-md transition-all duration-200 bg-card hover:border-primary/30 h-full flex flex-col">
        <div className="mb-2">
          {subcategory && (
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {subcategory}
            </span>
          )}
          <h3 className="text-lg font-bold mt-1 group-hover:text-primary transition-colors line-clamp-1">{title}</h3>
        </div>
        
        <div className="mt-auto pt-4 flex-1 flex items-center justify-center bg-muted/30 rounded-lg py-6 overflow-hidden">
          <div className="scale-90 md:scale-100 max-w-full overflow-x-auto px-2 scrollbar-hide text-center">
            <MathRenderer math={equation} block={true} />
          </div>
        </div>
      </div>
    </Link>
  );
}
