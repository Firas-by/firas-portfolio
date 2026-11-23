import React, { useState, useEffect, useRef } from 'react';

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
  const intervalRef = useRef(null);

  // ponytail: ensure interval is tracked in ref and cleaned up on unmount to prevent leaks
  const triggerAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    if (intervalRef.current) clearInterval(intervalRef.current);

    let iteration = 0;
    const length = text.length;

    intervalRef.current = setInterval(() => {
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
        if (intervalRef.current) clearInterval(intervalRef.current);
        setDisplayText(text);
        setIsAnimating(false);
      }
    }, speed);
  };

  useEffect(() => {
    if (animateOn === 'mount') {
      triggerAnimation();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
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
