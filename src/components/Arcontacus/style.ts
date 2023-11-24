import styled, { keyframes } from "styled-components";

const pulse = keyframes`
 0% {
		transform: scale(0.95);
		box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.7);
	}

	70% {
		transform: scale(1);
		box-shadow: 0 0 0 10px rgba(0, 0, 0, 0);
	}

	100% {
		transform: scale(0.95);
		box-shadow: 0 0 0 0 rgba(0, 0, 0, 0);
	}

`;

const animate1 = keyframes` 0% {
    transform: translateY(-.3rem);
  }
  100% {
    transform: translateY(.3rem);
  }`;

export const ContainerContactUs = styled.div`
  bottom: 20px;
  right: 20px;
  z-index: 10000;
  position: fixed !important;
  height: 70px;
  opacity: 1;
  animation-duration: 1s;
  /* animation-fill-mode: both; */
`;

export const MessageButton = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.black};
  cursor: pointer;
  border-radius: 50px;
  height: 70px;
  min-width: 70px;
`;

export const OnlineContactUs = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.green};
  position: absolute;
  top: 6px;
  right: 6px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  z-index: 1;
`;

export const IconContactUS = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.pure};
  width: 50px;
  height: 50px;
  top: 10px;
  right: 10px;
  border-radius: 50px;
  position: absolute;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 20000;
`;

export const Pulsation = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.black};
  width: 100%;
  height: 100%;
  border-radius: 50px;
  position: relative;
  z-index: 0;
  animation: ${pulse} 2s infinite;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 50px;
    background-color: ${({ theme }) => theme.colors.principal.black};
    animation: ${pulse} 2s infinite;
    animation-delay: 0.5s;
  }
`;

export const MessageContact = styled.div`
  display: flex;
  min-height: 47px;
  padding: 14px 20px 14px;
  align-items: center;
  justify-content: center;
  gap: 2px;
  white-space: nowrap;
  color: grey;
  position: absolute; /* Agrega esta línea */
  top: -54px; /* Ajusta esta coordenada según tus necesidades */
  right: 16%; /* Ajusta esta coordenada según tus necesidades */
  background: white;
  border-radius: 7px;
  box-shadow: 1px 12px 33px rgba(0, 0, 0, 0.5);

  &::before {
    border: 10px solid white;
    content: "";
    border-left-color: transparent;
    border-bottom-color: transparent;
    border-right-color: transparent;
    position: absolute;
    bottom: -18px;
    right: 15px;
    /* transform: rotate(-8deg); */
  }
`;

export const DotAnimationPulse = styled.div`
  background-color: grey;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  &:nth-of-type(1) {
    animation: ${animate1} 0.4s alternate infinite linear;
  }
  &:nth-of-type(2) {
    animation: ${animate1} 0.4s 0.13s alternate infinite linear;
  }
  &:nth-of-type(3) {
    animation: ${animate1} 0.4s 0.26s alternate infinite linear;
  }
`;

export const TypeContactContainer = styled.div`
  display: flex;
  transition: transform 0.5s;

  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  white-space: nowrap;
  color: grey;
  position: absolute;
  top: -232px;
  right: 16%;
  background: white;
  border-radius: 7px;
  box-shadow: 1px 12px 33px rgba(0, 0, 0, 0.5);

  &::before {
    border: 10px solid white;
    content: "";
    border-left-color: transparent;
    border-bottom-color: transparent;
    border-right-color: transparent;
    position: absolute;
    bottom: -18px;
    right: 15px;
  }
`;

export const TypeContactHeader = styled.div`
  padding: 18px 15px;
  color: ${({ theme }) => theme.colors.principal.pure};
  font-size: 17px;
  width: 100%;
  border-top-left-radius: 7px;
  border-top-right-radius: 7px;
  background-color: ${({ theme }) => theme.colors.principal.black};
`;

export const BGbackground = styled.div`
  background-color: red;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  width: 40px;
  height: 40px;
`;

export const TypeContactSection = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  &:hover {
    background-color: blue;
  }
`;

export const CloseTypeContactSection = styled.div`
  background-color: black;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  height: 25px;
  width: 25px;
  border-radius: 50%;
  position: absolute;
  top: -270px;
  right: 0;
  cursor: pointer;
`;
