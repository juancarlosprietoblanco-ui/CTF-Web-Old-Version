import styled from "styled-components";

export const StyledLink = styled.a`
  color: ${({ theme }) => theme.colors.principal.bold};
  font-weight: bold;
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;
