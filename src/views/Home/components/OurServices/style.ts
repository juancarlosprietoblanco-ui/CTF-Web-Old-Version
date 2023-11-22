import styled from "styled-components";

export const ServiceItemsContainer = styled.div`
  padding: 3rem 2rem 0.5rem 2rem;
  display: flex;
  justify-content: center;
`;

export const ServiceItemsWrapper = styled.div`
  width: 80%;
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
  display: flex;
  flex-wrap: wrap;
  /* gap: 2rem; */
  justify-content: space-around;

  @media (max-width: 776px) {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
  }
`;
