import styled from "styled-components";

export const LogoContent = styled.div`
  padding: 10px 0;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const CompanyName = styled.a`
  font-size: 20px;
  color: ${({ theme }) => theme.colors.principal.pure};
  font-weight: 300;
  cursor: pointer;
`;

export const CodeToFitImg = styled.img`
  max-height: 50px;
`;
