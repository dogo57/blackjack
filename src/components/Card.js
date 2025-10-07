// src/components/Card.js

import React, { useRef, useState, useEffect } from 'react';
import './Card.css';
import './CardAnimations.css';

const CardComponent = ({ card, isHidden, isSelected, isUsed, isViewerCard, onClick, style: propStyle }) => {
  const cardRef = useRef(null);
  const [animationStyle, setAnimationStyle] = useState({});

  // ***** INÍCIO DA ALTERAÇÃO *****
  useEffect(() => {
    // A animação de Idle só é aplicada se não for uma carta do visualizador
    if (!isViewerCard) {
      // 1. Duração aleatória: Cada carta terá uma velocidade de flutuação ligeiramente diferente.
      //    Aqui, a animação durará entre 8 e 12 segundos.
      const randomDuration = 8 + Math.random() * 4;

      // 2. Atraso aleatório: Cada carta começará em um ponto diferente do seu ciclo de animação.
      const randomDelay = -(Math.random() * randomDuration);

      // 3. Aplica ambos os estilos aleatórios à carta.
      setAnimationStyle({
        animationDuration: `${randomDuration.toFixed(2)}s`,
        animationDelay: `${randomDelay.toFixed(2)}s`,
      });
    }
  }, [isViewerCard]);
  // ***** FIM DA ALTERAÇÃO *****

  useEffect(() => {
    // Animação de hover 3D também só se aplica a cartas que não são do viewer
    if (isViewerCard) return;

    const cardElement = cardRef.current;
    if (!cardElement) return;

    const handleMouseMove = (e) => {
      if (isSelected) return;
      const rect = cardElement.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = (-y / rect.height) * 15;
      const rotateY = (x / rect.width) * 15;

      cardElement.style.transition = 'transform 0.1s';
      cardElement.style.transform = `perspective(1000px) scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      cardElement.style.zIndex = '10';
    };

    const handleMouseLeave = () => {
      cardElement.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
      cardElement.style.transform = '';
      cardElement.style.zIndex = '';
    };

    cardElement.addEventListener('mousemove', handleMouseMove);
    cardElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cardElement.removeEventListener('mousemove', handleMouseMove);
      cardElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isSelected, isViewerCard]);
  
  if (isHidden) {
    return <div className="card back"></div>;
  }

  const color = (card.suit === '♥' || card.suit === '♦') ? 'red' : 'black';
  
  // Define as classes com base nas props
  let cardClassName = 'card';
  if (isSelected) cardClassName += ' selected';
  if (isUsed) cardClassName += ' used';
  if (!isViewerCard) cardClassName += ' idle-animation';
  
  const combinedStyle = { 
    ...propStyle, 
    ...animationStyle,
    color, 
  };

  return (
    <div 
      ref={cardRef} 
      className={cardClassName} 
      style={combinedStyle} 
      onClick={!isViewerCard ? onClick : undefined}
    >
      <div className="rank">{card.displayRank}</div>
      <div className="suit">{card.suit}</div>
    </div>
  );
};

const Card = React.memo(CardComponent);
export default Card;