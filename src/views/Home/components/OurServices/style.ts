import styled from "styled-components";

export const ServiceItemsContainer = styled.div`
  padding: 3rem 2rem 0.5rem 2rem;
  gap: 1rem;
  /* background-color: ${({ theme }) => theme.colors.principal.codetofit}; */

  display: flex;
  flex-direction: column;
`;

export const ServiceItemsHead = styled.h1`
  display: flex;
  justify-content: center;
`;

export const ServiceItems = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5rem;
  justify-content: center;

  @media (max-width: 776px) {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
  }
`;
