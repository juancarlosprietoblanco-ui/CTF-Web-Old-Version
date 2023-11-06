import styled from "styled-components";
import Arrow from "../../assets/svg/Arrow";

export const FaqSection = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 40px;

  @media (max-width: 780px) {
    padding: 20px;
  }
`;

export const FaqWrap = styled.div`
  max-width: 80%;
  padding: 41px 0 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const FaqContainer = styled.div`
  padding: 24px;
  background-color: #fff;
  border-radius: 10px;
`;

export const TitleFaq = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 600;
  min-width: 52vw;
`;

type RotatedArrowProps = {
  isRotated: boolean;
};

export const RotatedArrow = styled.div<RotatedArrowProps>`
  transform: ${({ isRotated }) =>
    isRotated ? "rotate(180deg)" : "rotate(0deg)"};
  transition: all 0.6s linear;
  cursor: pointer;
`;

export const TitleH2 = styled.h2`
  font-size: 24px;
  color: #fff;
  font-weight: 500;
`;

export const Divider = styled.div`
  margin: 16px 0;
  border: 1px solid #e3ded7;
`;

export const FaqDefinition = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: #2b2a2b;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.6s ease-out;

  &.active {
    max-height: 100px;
    transition: max-height 0.6s ease-in;
  }
`;

export const FaqAboutUs = styled.a`
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 19px;
`;
