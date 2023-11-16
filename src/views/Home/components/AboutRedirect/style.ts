import styled from "styled-components";

export const AboutMainWrap = styled.div`
  display: grid;
  margin: 5rem;
  grid-template-columns: 1fr 1fr;
  background-color: #e4edf0;
  padding: 3rem;
  border-radius: 15px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    margin: 2rem;
  }
`;
export const AboutMainTitle = styled.h1`
  color: ${({ theme }) => theme.colors.principal.codetofit};
`;
export const AboutMainDefinition = styled.p``;

export const ButtonAbout = styled.button`
  width: fit-content;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 16px;
  border-radius: 15px;
  color: ${({ theme }) => theme.colors.principal.pure};
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
`;
export const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;
export const DivImgAbout = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  @media (max-width: 768px) {
    display: none;
  }
`;
