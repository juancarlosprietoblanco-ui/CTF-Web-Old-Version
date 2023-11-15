import styled, { keyframes } from "styled-components";

export const Container = styled.section`
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
  color: ${({ theme }) => theme.colors.principal.pure};
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 10px;
  position: relative;
  padding: 9rem 3rem 0;
  @media (max-width: 768px) {
    padding: 5rem 1rem 0;
    grid-template-columns: 1fr;
    min-height: 400px;
  }
`;

export const LeftIntroduction = styled.div`
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const RightIntroduction = styled.div`
  position: relative;
  z-index: 5;
  @media (max-width: 768px) {
    display: none;
  }
`;

export const TitleIntroduction = styled.h1`
  font-size: 3rem;
  line-height: 50px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.principal.pure};
`;
export const DefinitionIntroduction = styled.p`
  font-weight: 300;
  font-size: 1.5rem;
  line-height: 30px;
`;

export const Section = styled.section`
  background-color: ${({ theme }) => theme.colors.principal.pure};
  display: flex;
  justify-content: center;
`;
