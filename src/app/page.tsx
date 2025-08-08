'use client';

import { useState, useEffect } from 'react';
import Counter from '@/components/Counter';
import ListView from '@/components/ListView';

export default function Home() {
  const [items, setItems] = useState<number[]>([]);

  useEffect(() => {
    const savedItems = localStorage.getItem('counterList');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  // items to localStorage
  useEffect(() => {
    localStorage.setItem('counterList', JSON.stringify(items));
  }, [items]);

  const handleAdd = (value: number) => {
    // Prevent duplicates 
    if (!items.includes(value)) {
      setItems(prev => [...prev, value]);
    }
  };

  const handleClear = () => {
    setItems([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        <header className="text-center py-6 md:py-8 mb-6 md:mb-8">
      
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-primary via-primary/80 to-blue-600 bg-clip-text text-transparent">
              Counter App
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            A sleek counter app with list management, sorting, and saved data.
          </p>
        </header>

        <main className="mb-8 md:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 xl:gap-12 items-start">
            {/* Counter Section */}
            <div className="space-y-3 md:space-y-4">
              <div className="text-center">
                <h2 className="text-xl md:text-2xl font-semibold mb-1 md:mb-2">Counter Control</h2>
                <p className="text-sm md:text-base text-muted-foreground">Increment, decrement, and add numbers to your collection</p>
              </div>
              <div className="flex justify-center">
                <Counter onAdd={handleAdd} />
              </div>
            </div>
            
            {/* ListView Section */}
            <div className="space-y-3 md:space-y-4">
              <div className="text-center">
                <h2 className="text-xl md:text-2xl font-semibold mb-1 md:mb-2">Number Collection</h2>
                <p className="text-sm md:text-base text-muted-foreground">View, sort, and manage your added numbers</p>
              </div>
              <div className="flex justify-center">
                <ListView items={items} onClear={handleClear} />
              </div>
            </div>
          </div>

          <div className="hidden lg:flex justify-center mt-8 lg:mt-10">
            <div className="relative">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
              
              <div className="relative flex items-center justify-center">
                <div className="flex items-center gap-3 px-4 md:px-6 py-2 md:py-3 bg-muted/30 rounded-full border border-border/50 backdrop-blur-sm shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs md:text-sm text-muted-foreground">Live Sync</span>
                  </div>
                  <div className="w-px h-3 md:h-4 bg-border"></div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs md:text-sm text-muted-foreground">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <div className="w-px h-3 md:h-4 bg-border"></div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs md:text-sm text-muted-foreground">
                      {items.length > 0 ? `${Math.min(...items)}-${Math.max(...items)}` : 'No data'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile View */}
          <div className="lg:hidden flex justify-center mt-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-muted/20 rounded-full border border-border/30">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-muted-foreground">
                {items.length} {items.length === 1 ? 'item' : 'items'} • {items.length > 0 ? `${Math.min(...items)}-${Math.max(...items)}` : 'No data'}
              </span>
            </div>
          </div>
        </main>

        <footer className="text-center py-6 md:py-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 mb-3 md:mb-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs md:text-sm text-muted-foreground">
                Next.js 15
              </span>
            </div>
            <div className="hidden md:block w-1 h-1 bg-border rounded-full"></div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse delay-100"></div>
              <span className="text-xs md:text-sm text-muted-foreground">
                Tailwind CSS
              </span>
            </div>
            <div className="hidden md:block w-1 h-1 bg-border rounded-full"></div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse delay-200"></div>
              <span className="text-xs md:text-sm text-muted-foreground">
                shadcn/ui
              </span>
            </div>
          </div>
          <p className="text-xs md:text-sm text-muted-foreground">
            RAIQA Health Assignment • Data Persistence • List Management • Sorting
          </p>
        </footer>
      </div>
    </div>
  );
}