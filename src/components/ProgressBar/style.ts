import styled from "styled-components";

export const Container = styled.div`
  /* display: flex;
  flex-direction: column;
  align-items: center; */
  padding: 5rem;
`;
export const TopProgressBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  text-align: center;
`;

export const TitleProgressBar = styled.h2``;
export const DefinitionProgressBar = styled.p`
  color: ${({ theme }) => theme.colors.principal.grey};
`;
// 163;
// 230;155
export const ContainerProgress = styled.div`
  display: flex;
  align-items: stretch; // Alinea verticalmente los elementos
  gap: 2rem;
  justify-content: center;
  width: 100%;
  overflow: hidden;
  padding-top: 4rem;
  /* height: 500px; // Ajusta una altura fija para el contenedor de progreso */
`;

export const ProgressContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  gap: 149px; // Ajusta el espacio entre los círculos
  margin-top: 6rem;
  height: 100%;
  &::before {
    content: "";
    background-color: grey; // Ajusta la variable CSS aquí
    width: 4px;
    height: 100%;
    position: absolute;
    z-index: -1;
  }
`;

export const Progress = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 0%;
  z-index: -1;
  transition: height 0.4s ease;
`;

export const Circle = styled.div`
  background-color: #fff;
  color: #999;
  border-radius: 50%;
  height: 30px;
  width: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid ${({ theme }) => theme.colors.principal.codetofit};
  transition: 0.4s ease;

  &.active {
    background-color: ${({ theme }) => theme.colors.principal.codetofit};
  }
`;

interface StepTextContainerProps {
  textPosition: string;
}

export const StepTextContainer = styled.div<StepTextContainerProps>`
  display: flex;
  flex-direction: column;
  align-items: ${({ textPosition }) =>
    textPosition === "left" ? "flex-start" : "flex-end"};
  position: relative;
`;
export const StepTextProgress = styled.div`
  position: absolute;
`;

interface StepBackground {
  hasStep: boolean;
}

export const StepText = styled.div<StepBackground>`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: ${({ hasStep }) => (hasStep ? "30px" : "5px")};
  border-radius: 12px;
  background-color: ${({ theme, hasStep }) =>
    hasStep ? theme.colors.principal.codetofit : ""};

  height: 180px;
  justify-content: center;
`;

export const TitleStepText = styled.h3`
  color: ${({ theme }) => theme.colors.principal.bold};
`;
export const DefinitionStepText = styled.p`
  color: ${({ theme }) => theme.colors.principal.pure};
`;

export const NumberStepText = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.bold};
  border-radius: 20px;
  padding: 12px;
`;
