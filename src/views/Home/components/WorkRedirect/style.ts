import styled from "styled-components";

export const WorkRedirectContent = styled.div`
  padding: 2rem 8rem;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  /* display: flex; */
  /* justify-content: center; */
  background-color: ${({ theme }) => theme.colors.principal.terciary};
  @media (max-width: 776px) {
    grid-template-columns: 1fr;
    /* flex-direction: column; */
    gap: 2rem;
  }
`;
export const WorkRedirectSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: start;
  gap: 1rem;
  max-width: 600px;
`;
export const WorkRedirectImg = styled.div`
  display: flex;
  justify-content: center;
  @media (max-width: 776px) {
    justify-content: center;
  }
`;
export const WorkRedirectTitle = styled.h2`
  font-size: 36px;
  line-height: 1.15em;
  font-weight: 600;
`;
export const WorkRedirectDefinition = styled.p`
  font-size: 18px;
  font-weight: 300;
  line-height: 1.5em;
  color: #777777;
`;

export const ImgWorkRedirect = styled.img`
  max-height: 400px;
`;

export const ButtonWorRedirect = styled.button`
  width: fit-content;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 16px;
  border-radius: 15px;
  color: ${({ theme }) => theme.colors.principal.pure};
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
`;
