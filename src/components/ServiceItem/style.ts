import styled from "styled-components";

export const ServiceItemCard = styled.div`
  display: flex;
  flex-direction: column;
  /* max-width: 30%; */
  position: relative;
  cursor: pointer;
  align-items: center;
  @media (max-width: 776px) {
    max-width: 100%;
  }
`;

export const ServiceItemTitle = styled.h2`
  color: white;
`;

export const ServiceItemText = styled.p`
  color: ${({ theme }) => theme.colors.principal.grey};
  overflow: hidden;
  transition: height 1.3s ease;
  display: flex;
  text-align: center;
  justify-content: center;
  align-items: center;
  padding: 15px;
  font-size: 16px;
  line-height: 1.4em;
  font-weight: 500;
  white-space: break-spaces;
  padding-bottom: 2rem;
  /* max-height: 0; */
  /* &:after {
    content: "";
    position: absolute;
    bottom: 15px;
    left: 50%;
    width: 30px;
    height: 4px; /* Ajustar el grosor del subrayado */
  /* border-radius: 15px;
    background-color: ${({ theme }) =>
    theme.colors.principal.bold}; /* Establecer el color amarillo */
  /* } */
`;

export const ImgService = styled.div``;

interface ServiceSlideProps {
  isHovered: boolean;
  className?: string;
}
export const ServiceFristSlide = styled.div<ServiceSlideProps>`
  position: relative;
  z-index: 1;
  width: 300px;
  height: 200px;
  gap: 0.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #1a1a1ad6;
  border-radius: 15px;
  justify-content: center;
  /* transition: border-bottom-right-radius 1.3s ease,
    border-bottom-left-radius 0.3s ease; */
  /* transition: transform 1.3s ease;
  transform: translateY(${({ isHovered }) => (isHovered ? "0" : "30%")}); */
  border-bottom-right-radius: ${({ isHovered }) => (isHovered ? "0" : "15px")};
  border-bottom-left-radius: ${({ isHovered }) => (isHovered ? "0" : "15px")};

  @media (max-width: 776px) {
    border-radius: 15px;
    transform: none;
    &:hover {
      background-color: ${({ theme }) =>
        theme.colors.principal.bold}; /* Establecer el color amarillo */
    }
  }
`;

export const ServiceSecondSlide = styled.div<ServiceSlideProps>`
  /* position: absolute; */
  top: 100%;
  max-width: 300px;
  left: 0;
  border: 1px solid black;
  border-bottom-right-radius: 15px;
  border-bottom-left-radius: 15px;
  overflow: hidden;
  max-height: 0;
  transition: max-height 1.6s ease-out;
  opacity: ${({ isHovered }) => (isHovered ? "1" : "0")};
  /* transition: max-height 2.5s ease, opacity 0.4s ease-in-out; Agregar una transición de opacidad */
  /* transform: translateY(${({ isHovered }) =>
    isHovered ? "0" : "-100%"}); */
  &.active {
    max-height: 200px;
    transition: max-height 1.6s ease-in;
  }
`;
