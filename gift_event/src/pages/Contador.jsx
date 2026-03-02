import React, { useEffect, useState } from "react";
import "./contador.css";

export default function Contador({ tiempo, onFinish }) {
  const [count, setCount] = useState(Number(tiempo) || 5);
  const [prevCount, setPrevCount] = useState(Number(tiempo) || 5);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    if (count <= 0) {
      onFinish();
      return;
    }

    const timer = setTimeout(() => {
      setIsFlipping(true);
      setPrevCount(count);
      setCount(Math.max(count - 1, 0));
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onFinish]);

  // Reset flip cuando termine la animación
  useEffect(() => {
    if (isFlipping) {
      const timeout = setTimeout(() => {
        setIsFlipping(false);
      }, 800); // Duración de la animación
      return () => clearTimeout(timeout);
    }
  }, [isFlipping]);

  return (
    <div className="flip-container">
      <div className="flip-card contador">
        {/* Cara FRONT (número anterior) */}
        <div className={`flip-front contador ${isFlipping ? 'animate-flip' : ''}`}>
          {count}
        </div>
        
        {/* Cara BACK (número nuevo) */}
        <div className="flip-back contador">
          {count}
        </div>
      </div>
    </div>
  );
}
