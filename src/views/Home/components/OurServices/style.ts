import styled from "styled-components";

export const ServiceItemsContainer = styled.div`
  padding: 3rem 2rem 0.5rem 2rem;
  display: flex;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.principal.terciary};
`;

export const ServiceItemsWrapper = styled.div`
  /* width: 80%; */
  gap: 1rem;
  /* background-color: ${({ theme }) => theme.colors.principal.codetofit}; */

  display: flex;
  flex-direction: column;
`;

export const ServiceItemsHead = styled.h1`
  display: flex;
  /* justify-content: space-around; */
`;

export const ServiceItems = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  /* flex-wrap: wrap; */
  justify-content: center;
  gap: 2rem;
  justify-content: space-around;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;
