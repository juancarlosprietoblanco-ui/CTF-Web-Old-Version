import styled from "styled-components";

export const Button = styled.button`
  width: fit-content;
  max-height: 50px;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 16px;
  border-radius: 15px;
  box-shadow: 0 0 30px 0 #0537458f;
  color: ${({ theme }) => theme.colors.principal.pure};
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
`;
