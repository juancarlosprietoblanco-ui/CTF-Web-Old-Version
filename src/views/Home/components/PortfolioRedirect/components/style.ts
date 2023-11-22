import styled, { keyframes } from "styled-components";

const marqueeAnimation = keyframes`
 to {
    transform: translateX(-100%);
  }
`;

export const MarqueeContainer = styled.div`
  display: grid;
  align-content: center;
  overflow: hidden;
  gap: 2rem;
  width: 100%;
  font-size: 1.5rem;
  line-height: 1.5;
  border: 8px solid ${({ theme }) => theme.colors.principal.codetofit};
  border-radius: 15px;
`;

export const MarqueeGroup = styled.div<{ reverse?: boolean }>`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 2rem;
  min-width: 100%;
  animation: ${marqueeAnimation} 60s linear infinite;

  /* ${({ reverse }) =>
    reverse &&
    `
       animation-direction: reverse;
    animation-delay: calc(20s / -2);
  `} */
`;

export const MarqueeImage = styled.img`
  max-width: clamp(10rem, 1rem + 28vmin, 20rem);
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 1rem;
`;

export const MarqueeText = styled.p`
  background-image: linear-gradient(/* ... */);
  /* -webkit-background-clip: text;
  -webkit-text-fill-color: transparent; */
`;
