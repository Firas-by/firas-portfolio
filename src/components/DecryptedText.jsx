import React, { useState, useEffect } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

export default function DecryptedText({ 
  text, 
  speed = 40, 
  maxIterations = 10,
  sequential = false,
  revealDirection = 'start',
  className = '',
  animateOn = 'mount' // 'mount' or 'hover'
}) {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);

  const triggerAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    let iteration = 0;
    const length = text.length;

    const interval = setInterval(() => {
      setDisplayText(() => {
        return text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '\n') return char;

            // Determine if this character should be revealed
            const progress = (iteration / maxIterations) * length;
            const isRevealed = revealDirection === 'start' 
              ? index < progress 
              : index > length - progress;

            if (isRevealed || iteration >= maxIterations) {
              return text[index];
            }

            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('');
      });

      iteration += 1;

      if (iteration > maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        setIsAnimating(false);
      }
    }, speed);
  };

  useEffect(() => {
    if (animateOn === 'mount') {
      triggerAnimation();
    }
  }, [text]);

  return (
    <span 
      className={`inline-block font-mono ${className}`}
      onMouseEnter={() => {
        if (animateOn === 'hover') triggerAnimation();
      }}
    >
      {displayText}
    </span>
  );
}
