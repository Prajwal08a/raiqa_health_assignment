'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ListViewProps {
  items: number[];
  onClear: () => void;
}

export default function ListView({ items, onClear }: ListViewProps) {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [sortedItems, setSortedItems] = useState<number[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const sorted = [...items].sort((a, b) => {
      return sortOrder === 'asc' ? a - b : b - a;
    });
    setSortedItems(sorted);
    setTimeout(() => setIsAnimating(false), 300);
  }, [items, sortOrder]);

  const toggleSort = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  const getMinMax = () => {
    if (items.length === 0) return { min: null, max: null };
    return {
      min: Math.min(...items),
      max: Math.max(...items)
    };
  };

  const { min, max } = getMinMax();

  return (
    <Card className="w-full max-w-md transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-primary/20">
      <CardHeader className="text-center pb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse delay-100"></div>
          <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse delay-200"></div>
        </div>
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Number Collection
        </CardTitle>
        <p className="text-muted-foreground text-sm">Your sorted number list</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center gap-2">
          <Button
            onClick={toggleSort}
            variant="outline"
            disabled={items.length === 0}
            className="flex-1 h-10 border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
          >
            <span className="flex items-center gap-2">
              {sortOrder === 'asc' ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                  </svg>
                  Ascending
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
                  </svg>
                  Descending
                </>
              )}
            </span>
          </Button>
          <Button
            onClick={onClear}
            variant="destructive"
            disabled={items.length === 0}
            className="h-10 border-2 border-red-200 hover:border-red-400 hover:bg-red-50 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </Button>
        </div>
        
        {items.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-muted/30 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-muted-foreground">No numbers added yet</p>
            <p className="text-sm text-muted-foreground mt-1">Start adding numbers from the counter</p>
          </div>
        ) : (
          <div className="space-y-2">
            <ScrollArea className="h-64 w-full rounded-lg border border-border">
              <div className="p-2 space-y-2">
                {sortedItems.map((item, index) => {
                  const isMin = item === min;
                  const isMax = item === max;
                  
                  return (
                    <div
                      key={`${item}-${index}`}
                      className={`group flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 hover:scale-102 hover:shadow-md ${
                        isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                      } ${
                        isMin ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 hover:border-green-300' : 
                        isMax ? 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200 hover:border-red-300' : 
                        'bg-gradient-to-r from-muted/30 to-muted/10 border-border hover:border-primary/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          isMin ? 'bg-green-200 text-green-800' : 
                          isMax ? 'bg-red-200 text-red-800' : 
                          'bg-primary/10 text-primary'
                        }`}>
                          {index + 1}
                        </div>
                        <span className={`text-lg font-semibold ${
                          isMin ? 'text-green-800' : 
                          isMax ? 'text-red-800' : 
                          'text-foreground'
                        }`}>
                          {item}
                        </span>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {isMin && min !== max && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            Min
                          </Badge>
                        )}
                        {isMax && min !== max && (
                          <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-200">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                            </svg>
                            Max
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        )}
        
        {items.length > 0 && (
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">
                Total: {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <div className="flex gap-1">
              {min !== null && (
                <Badge variant="outline" className="text-green-700 border-green-200">
                  Min: {min}
                </Badge>
              )}
              {max !== null && (
                <Badge variant="outline" className="text-red-700 border-red-200">
                  Max: {max}
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}