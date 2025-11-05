import React from "react";
import styled, { keyframes } from "styled-components";

const twinkle = keyframes`
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
`;

const StyledStarsContainer = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.1) 100%);
  overflow: hidden;
`;

const Star = styled.div`
  position: absolute;
  background: #f272c8;
  border-radius: 50%;
  animation: ${twinkle} ${props => props.duration || '3s'} infinite ease-in-out;
  animation-delay: ${props => props.delay || '0s'};
  left: ${props => props.x || '50%'};
  top: ${props => props.y || '50%'};
  width: ${props => props.size || '2px'};
  height: ${props => props.size || '2px'};
`;

const StarsCanvas = () => {
  const stars = Array.from({ length: 200 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2
  }));

  return (
    <StyledStarsContainer>
      {stars.map(star => (
        <Star
          key={star.id}
          x={`${star.x}%`}
          y={`${star.y}%`}
          size={`${star.size}px`}
          duration={`${star.duration}s`}
          delay={`${star.delay}s`}
        />
      ))}
    </StyledStarsContainer>
  );
};

export default StarsCanvas;