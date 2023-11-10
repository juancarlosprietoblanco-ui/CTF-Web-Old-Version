import styled from "styled-components";

export const PortfolioContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4rem;
  background-color: #e4edf0;
`;

export const PortfolioHeader = styled.div`
  padding: 8rem 17rem 2rem;
  display: flex;
  /* flex-direction: column; */
  gap: 2rem;
  align-items: center;
  justify-content: center;
  /* justify-content: space-around; */
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
`;

export const PortfolioHeaderTitle = styled.h1`
  color: ${({ theme }) => theme.colors.principal.pure};
`;

export const PortfolioHeaderDefinition = styled.p`
  color: ${({ theme }) => theme.colors.principal.pure};
  text-align: center;
`;

export const PortfolioExample = styled.div`
  height: 399px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
