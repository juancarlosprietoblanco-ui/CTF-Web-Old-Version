import styled from "styled-components";

export const ServiceItemsContainer = styled.div`
  padding: 3rem 2rem;
  display: flex;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.principal.terciary};
`;

export const ServiceItemsWrapper = styled.div`
  /* width: 80%; */
  gap: 2rem;
  /* background-color: ${({ theme }) => theme.colors.principal.codetofit}; */

  display: flex;
  flex-direction: column;
`;

export const ServiceItemsHead = styled.h1`
  display: flex;
  justify-content: center;
  text-align: center;
  /* justify-content: space-around; */
`;

export const ServiceItems = styled.div`
  /* display: grid;
  grid-template-columns: 1fr 1fr 1fr; */
  display: flex;

  /* flex-wrap: wrap; */
  justify-content: center;
  gap: 2rem;
  @media (max-width: 1024px) {
    /* grid-template-columns: 1fr 1fr; */
    flex-wrap: wrap;
    gap: 1rem;
  }
`;
