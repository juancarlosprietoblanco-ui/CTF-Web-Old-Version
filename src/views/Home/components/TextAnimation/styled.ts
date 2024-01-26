import styled, { keyframes } from "styled-components";

const blink = keyframes`
  from, to {
    border-color: transparent;
  }
  50% {
    border-color: #ffffff;
  }
`;

export const ConsoleUnderscoreStyled = styled.span`
  &:after {
    content: "|";
    animation: ${blink} 0.8s infinite;
    margin-left: 0.5rem;
    font-size: 24px;
  }
`;

export const ConsoleContainer = styled.div`
  display: inline-block;
  position: relative;
  font-size: 24px;
  line-height: 30px;
`;
