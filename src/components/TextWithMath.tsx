import React from 'react';
import MathRenderer from './MathRenderer';

export default function TextWithMath({ text }: { text: string }) {
  if (!text) return null;
  
  // Split by double dollar first ($$), then single dollar ($).
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g);
  
  return (
    <span className="whitespace-pre-wrap">
      {parts.map((part, i) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          return <MathRenderer key={i} math={part.slice(2, -2)} block={true} />;
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          return <MathRenderer key={i} math={part.slice(1, -1)} block={false} />;
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </span>
  );
}
