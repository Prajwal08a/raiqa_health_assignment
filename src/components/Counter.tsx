'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CounterProps {
  onAdd: (value: number) => void;
}

export default function Counter({ onAdd }: CounterProps) {
  const [count, setCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const increment = () => {
    setCount(prev => prev + 1);
    triggerAnimation();
  };

  const decrement = () => {
    setCount(prev => Math.max(0, prev - 1));
    triggerAnimation();
  };

  const triggerAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 200);
  };

  const handleAdd = () => {
    if (count > 0) {
      onAdd(count);
      setCount(0);
    }
  };

  return (
    <Card className="w-full max-w-md transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-primary/20">
      <CardHeader className="text-center pb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse delay-100"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse delay-200"></div>
        </div>
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Counter
        </CardTitle>
        <p className="text-muted-foreground text-sm">Add numbers to your collection</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center relative">
          <div className={`text-8xl font-bold bg-gradient-to-br from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent transition-all duration-200 ${
            isAnimating ? 'scale-110' : 'scale-100'
          }`}>
            {count}
          </div>
          {count > 0 && (
            <Badge variant="secondary" className="absolute -top-2 -right-2 bg-green-100 text-green-800 border-green-200">
              Ready to add
            </Badge>
          )}
        </div>
        
        <div className="flex justify-center gap-4">
          <Button
            onClick={decrement}
            variant="outline"
            size="lg"
            className="text-3xl w-16 h-16 rounded-full border-2 border-red-200 hover:border-red-400 hover:bg-red-50 transition-all duration-200 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={count === 0}
          >
            <span className="text-red-600">−</span>
          </Button>
          <Button
            onClick={increment}
            variant="outline"
            size="lg"
            className="text-3xl w-16 h-16 rounded-full border-2 border-green-200 hover:border-green-400 hover:bg-green-50 transition-all duration-200 hover:scale-110"
          >
            <span className="text-green-600">+</span>
          </Button>
        </div>
        
        <Button
          onClick={handleAdd}
          className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          size="lg"
          disabled={count === 0}
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add to List
          </span>
        </Button>
        
        {count === 0 && (
          <div className="text-center text-sm text-muted-foreground">
            Increment the counter to add numbers
          </div>
        )}
      </CardContent>
    </Card>
  );
}