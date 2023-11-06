import styled from "styled-components";

export const SectionTool = styled.div`
  padding: 3rem;
  gap: 2rem;
  display: flex;
  justify-content: center;
  flex-direction: column;
  @media (max-width: 576px) {
    /* Mobile devices */
    padding: 1rem;
  }
`;

export const Bold = styled.b`
  font-size: 24px;
`;

export const ContainerTool = styled.div`
  display: flex;
  /* padding: 0 10rem; */
  gap: 3rem;
  flex-wrap: wrap;
  justify-content: center;
  @media (max-width: 576px) {
    /* Mobile devices */
    gap: 1rem;
    padding: 0;
  }
  @media (min-width: 1380px) {
    padding: 0 10rem;
  }
`;
