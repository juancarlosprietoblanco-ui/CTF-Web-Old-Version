import styled from "styled-components";

export const PortfolioContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #e4edf0;
`;

export const PortfolioHeader = styled.div`
  padding: 3rem 8% 2rem;
  display: flex;
  /* flex-direction: column; */
  gap: 2rem;
  align-items: center;
  justify-content: center;
  /* justify-content: space-around; */
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
  flex-direction: column;
  @media (max-width: 768px) {
  }
`;
interface DividerProps {
  title?: boolean;
}

export const PortfolioHeaderTitle = styled.h1<DividerProps>`
  padding: 3rem;
  color: ${({ theme, title }) =>
    title ? theme.colors.principal.pure : theme.colors.principal.codetofit};
  font-weight: 700;
  font-size: 36px;
  line-height: 1.3em;
`;

export const Divider = styled.span<DividerProps>`
  // Estilos para el separador
  position: relative;
  /* color: #000; // Color del separador */
  &:after {
    content: "";
    left: -125px;
    position: absolute;
    width: 90px; // Ajusta el ancho según tus necesidades
    height: 3px;
    background-color: ${({ theme, title }) =>
      title ? theme.colors.principal.pure : theme.colors.principal.codetofit};

    top: 100%;
  }
`;

export const PortfolioHeaderDefinition = styled.p`
  color: ${({ theme }) => theme.colors.principal.pure};
  text-align: center;
  max-width: 60%;
  @media (max-width: 768px) {
    text-align: center;
    max-width: 100%;
  }
`;

export const PortfolioExample = styled.div`
  /* height: 399px; */
  /* padding: 3rem 3rem; */
  display: flex;
  gap: 4rem;
  /* justify-content: center; */
  flex-direction: column;
  align-items: center;
`;
export const PortfolioWrapper = styled.div`
  min-height: 500px;
  /* padding: 0 3rem; */
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2rem;
`;
