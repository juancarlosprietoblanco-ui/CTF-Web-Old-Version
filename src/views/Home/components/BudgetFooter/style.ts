import styled, { keyframes } from "styled-components";

const slideIn = keyframes`
  0% {
    opacity: 0;
    transform: translateY(100px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const BudgetFooterButton = styled.div`
  background-color: red;
  color: white;
  padding: 0.5rem;
  border-radius: 15px;
`;

export const BudgetFooterContainer = styled.div`
  z-index: 999;
  position: fixed !important;
  bottom: 30px;
  width: 100%;
  display: flex;
  justify-content: center;
  animation: ${slideIn} 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
`;
