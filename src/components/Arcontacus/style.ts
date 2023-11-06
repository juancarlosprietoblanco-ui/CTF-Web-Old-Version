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

export const ContainerContactUs = styled.div`
  bottom: 20px;
  right: 20px;
  z-index: 10000;
  position: fixed !important;
  height: 70px;
  opacity: 1;
  animation-duration: 1s;
  animation-fill-mode: both;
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
