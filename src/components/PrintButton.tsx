'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button 
      onClick={() => window.print()}
      className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg shadow-sm hover:bg-muted transition-colors text-sm font-medium"
    >
      <Printer size={16} />
      Print / PDF
    </button>
  );
}
