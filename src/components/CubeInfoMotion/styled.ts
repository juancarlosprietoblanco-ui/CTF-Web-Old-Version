import styled from "styled-components";

export const CubeContainer = styled.div`
  width: 220px;
  height: 160px;
  /* perspective: 10000px; */
  box-shadow: 10px 5px 5px grey;
  border: 1px solid grey;
  border-radius: 15px;
  @media (max-width: 576px) {
    /* Mobile devices */
    width: 136px;
    height: 260px;
  }

  @media (min-width: 576px) and (max-width: 768px) {
    /* Tablets */
    width: 150px;
    height: 230px;
  }
`;

export const Cube = styled.div<{ isActive: boolean }>`
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transform: ${(props) => (props.isActive ? "rotateX(90deg)" : "rotateX(0)")};
  transition: transform 0.5s;
  display: flex;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

export const CubeFace = styled.div`
  position: absolute;
  width: 100px;
  height: 100px;
`;

export const FrontFace = styled(CubeFace)`
  transform: translateZ(80px);
`;

export const BackFace = styled(CubeFace)`
  transform: rotateY(180deg) translateZ(10px);
`;

export const TopFace = styled(CubeFace)`
  transform: rotateX(90deg) translateZ(10px) scaley(-1);
  display: flex;
  flex-direction: column;
  text-align: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  padding: 0.5rem;
  white-space: break-spaces;
`;
export const TitleText = styled.h2`
  font-size: 14px;
`;
export const DefinitionText = styled.p`
  font-size: 12px;
`;

// export const BottomFace = styled(CubeFace)`
//   transform: rotateX(-90deg) translateZ(100px);
// `;

// export const RightFace = styled(CubeFace)`
//   transform: rotateY(-90deg) translateZ(100px);
// `;

// export const LeftFace = styled(CubeFace)`
//   transform: rotateY(90deg) translateZ(100px);
// `;
