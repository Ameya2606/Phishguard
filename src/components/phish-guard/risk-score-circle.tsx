'use client';

import * as React from 'react';
import type { AnalysisClassification } from '@/lib/local-analyzer';
import { cn } from '@/lib/utils';

interface RiskScoreCircleProps {
  score: number;
  classification: AnalysisClassification;
  className?: string;
}

export function RiskScoreCircle({ score, classification, className }: RiskScoreCircleProps) {
  const [displayScore, setDisplayScore] = React.useState(0);

  const normalizedScore = Math.min(Math.max(score, 0), 100);
  const circumference = 2 * Math.PI * 45; // 2 * pi * radius
  const offset = circumference - (normalizedScore / 100) * circumference;

  const colorClass = {
    Phishing: 'text-destructive',
    Suspicious: 'text-warning',
    Legitimate: 'text-success',
  }[classification];

  React.useEffect(() => {
    const animation = requestAnimationFrame(() => {
      setDisplayScore(normalizedScore);
    });
    return () => cancelAnimationFrame(animation);
  }, [normalizedScore]);
  

  return (
    <div className={cn("relative h-28 w-28", className)}>
      <svg className="h-full w-full" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          className={cn("transform-gpu transition-colors duration-500 opacity-20", colorClass)}
          strokeWidth="8"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
        />
        {/* Progress circle */}
        <circle
          className={cn("transform-gpu origin-center -rotate-90 transition-all duration-1000 ease-out", colorClass)}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={displayScore > 0 ? offset : circumference}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("font-headline text-3xl font-bold", colorClass)}>
          {Math.round(displayScore)}
        </span>
        <span className="text-xs text-muted-foreground">Risk Score</span>
      </div>
    </div>
  );
}
