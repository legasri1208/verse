"use client";

import { useState, useTransition, useRef } from 'react';
import { getPoemLine } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function VerseFlowClient() {
  const [line, setLine] = useState("Tap to begin a new verse...");
  const [keyword, setKeyword] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const [animationState, setAnimationState] = useState<'visible' | 'hiding'>('visible');
  const { toast } = useToast();

  const formRef = useRef<HTMLFormElement>(null);

  const handleGenerate = () => {
    if (isPending) return;

    if (isFirstLoad) {
      setIsFirstLoad(false);
    }
    
    setAnimationState('hiding');

    const animationDuration = 300; // ms
    setTimeout(() => {
        startTransition(async () => {
            const result = await getPoemLine(keyword);
            if (result.startsWith("The muses are resting.")) {
                toast({
                    variant: "destructive",
                    title: "An error occurred",
                    description: result,
                })
            } else {
                setLine(result);
            }
            setAnimationState('visible');
        });
    }, animationDuration);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleGenerate();
  };
  
  const handleScreenTap = (e: React.MouseEvent) => {
    if (formRef.current && formRef.current.contains(e.target as Node)) {
        return;
    }
    handleGenerate();
  };

  return (
    <main 
      className="flex min-h-screen w-full flex-col items-center justify-center gap-16 p-8 bg-background text-foreground cursor-pointer transition-colors duration-500 font-body"
      onClick={handleScreenTap}
    >
        <div className="flex flex-col items-center justify-center w-full text-center relative">
            <h1 className="font-bold text-3xl mb-4 text-foreground/80 font-headline">VerseFlow</h1>

            <div className="relative flex items-center justify-center min-h-[15rem] w-full max-w-4xl px-4">
              {isPending && animationState === 'hiding' && (
                  <Loader2 className="animate-spin text-primary absolute" size={48} />
              )}
              <p
                className={cn(
                  "font-headline text-3xl md:text-5xl transition-opacity duration-300 ease-in-out",
                  animationState === 'hiding' ? 'opacity-0' : 'opacity-100',
                  isFirstLoad ? 'text-muted-foreground font-normal' : 'font-medium'
                )}
              >
                {line}
              </p>
            </div>
        </div>
        
        <footer className="w-full max-w-md">
            <form ref={formRef} onSubmit={handleFormSubmit} className="flex gap-2 items-center">
                <Input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Add a keyword or mood..."
                    className="bg-transparent border-foreground/20 focus:ring-primary/50 placeholder:text-muted-foreground"
                    aria-label="Keyword or mood input"
                />
                <Button type="submit" disabled={isPending} variant="default" size="icon">
                    {isPending ? <Loader2 className="animate-spin" /> : <Sparkles />}
                    <span className="sr-only">Generate with keyword</span>
                </Button>
            </form>
            <p className="text-center text-xs text-muted-foreground mt-4">or just tap anywhere to generate</p>
        </footer>
    </main>
  );
}
