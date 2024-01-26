import styled from "styled-components";

export const PortfolioRedirectContainer = styled.div`
  display: grid;
  /* margin: 5rem; */
  padding: 5rem 8rem;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  /* background-color: #e4edf0;
  padding: 3rem;
  border-radius: 15px; */
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    margin: 2rem;
  }
`;

export const PortfolioWrapper = styled.div`
  display: grid;
  /* margin: 5rem; */
  grid-template-columns: 1fr;
  padding: 1rem;
  gap: 1rem;
  /* border-radius: 15px; */
  @media (max-width: 768px) {
    padding: 1rem;
    /* margin: 2rem; */
  }
`;
export const ImgPortfolioContainer = styled.div``;
