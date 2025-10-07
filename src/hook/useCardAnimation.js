// src/hook/useCardAnimation.js

import { useState, useEffect, useRef } from 'react';

// Hook para gerenciar as animações de idle e a inclinação 3D interativa
export function useCardAnimation() {
  const cardRef = useRef(null);
  const [animationStyle, setAnimationStyle] = useState({});

  // Efeito para o atraso da animação de idle (Seguro, roda apenas uma vez)
  useEffect(() => {
    const idleDelay = -(Math.random() * 5); // Variação de até 5 segundos
    setAnimationStyle({ animationDelay: `${idleDelay.toFixed(2)}s` });
  }, []);

  // Efeito para a interação 3D do mouse (Seguro, não causa re-renderização)
  useEffect(() => {
    const cardElement = cardRef.current;
    if (!cardElement) return;

    const handleMouseMove = (e) => {
      const rect = cardElement.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Calcula a rotação com base na posição do mouse dentro da carta
      const rotateX = (-y / rect.height) * 15; // 15 graus de inclinação máxima
      const rotateY = (x / rect.width) * 15;

      // Aplica a transformação diretamente ao DOM, sem atualizar o estado
      cardElement.style.transform = `perspective(1000px) scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      cardElement.style.zIndex = '10'; // Traz a carta para frente
    };

    const handleMouseLeave = () => {
      // Reseta a transformação quando o mouse sai
      cardElement.style.transform = '';
      cardElement.style.zIndex = '';
    };

    cardElement.addEventListener('mousemove', handleMouseMove);
    cardElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cardElement.removeEventListener('mousemove', handleMouseMove);
      cardElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return { cardRef, animationStyle };
}