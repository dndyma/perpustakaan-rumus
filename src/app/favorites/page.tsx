'use client';

import { useFavoriteStore } from '@/store/useFavoriteStore';
import FormulaCard from '@/components/FormulaCard';
import Link from 'next/link';
import { ArrowLeft, StarOff } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function FavoritesPage() {
  const [mounted, setMounted] = useState(false);
  const favorites = useFavoriteStore((state) => state.favorites);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Kembali ke Beranda
        </Link>
      </div>

      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Rumus Tersimpan</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Koleksi rumus yang telah Anda simpan untuk akses cepat.
        </p>
      </header>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((formula) => (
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
        <div className="bg-muted/30 border border-border rounded-xl p-10 text-center flex flex-col items-center justify-center min-h-[300px]">
          <div className="bg-muted p-4 rounded-full text-muted-foreground mb-4">
            <StarOff size={32} />
          </div>
          <h2 className="text-xl font-bold mb-2">Belum ada rumus tersimpan</h2>
          <p className="text-muted-foreground mb-6">Klik tombol Simpan pada halaman detail rumus untuk menambahkannya ke sini.</p>
          <Link href="/search">
            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Cari Rumus
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
