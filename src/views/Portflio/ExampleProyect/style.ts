import styled from "styled-components";

export const ExampleProyectContainer = styled.div`
  position: relative;
  width: 250px;
  height: 200px;
  overflow: hidden;
`;

export const InnerContainer = styled.div`
  overflow-y: scroll;
  height: auto;
`;

export const ImagePreview = styled.img<ImagePreviewProps>`
  width: 100%;
  height: 100%;
  transition: transform 4.5s ease-in-out;

  ${(props) =>
    props.isHovered &&
    `
    transform: translateY(-80%);
  `}
`;
interface ImagePreviewProps {
  isHovered: boolean;
}

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    transparent,
    transparent 80%,
    rgba(0, 0, 0, 0.8) 100%
  );
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease-in-out;
`;

export const ImageCaption = styled.div`
  width: 250px;
  padding: 10px 15px;
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
  border-bottom-left-radius: 15px;
  border-bottom-right-radius: 15px;

  color: #fff;
  overflow: hidden;
  transition: max-height 0.5s ease-in-out;
  transition: background-color 1.5s ease-in-out;
  &.active {
    background-color: ${({ theme }) => theme.colors.principal.secondary};
  }
  button {
    margin-left: 10px;
  }
`;

export const ExampleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-radius: 10px;
`;

export const TitleExample = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 600;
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

export const ExampleDefinition = styled.div`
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
