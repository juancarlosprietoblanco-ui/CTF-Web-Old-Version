import { useState } from "react";
import {
  // BackFace,
  // BottomFace,
  Cube,
  CubeContainer,
  DefinitionText,
  FrontFace,
  TitleText,
  // LeftFace,
  // RightFace,
  TopFace,
} from "./styled";

interface CubeInfoMotionProps {
  isActive: boolean;
  titleText: string;
  definitionText: string;
  topImage: React.ReactNode;
  onClick: () => void;
}
const CubeInfoMotion: React.FC<CubeInfoMotionProps> = ({
  titleText,
  definitionText,
  topImage,
  onClick,
}) => {
  const [isActive, setIsActive] = useState(false);

  const handleMouseEnter = () => {
    setIsActive(true);
  };

  const handleMouseLeave = () => {
    setIsActive(false);
  };
  return (
    <CubeContainer
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Cube isActive={isActive}>
        <FrontFace> {topImage}</FrontFace>
        <TopFace>
          <TitleText>{titleText}</TitleText>

          <DefinitionText>{definitionText}</DefinitionText>
        </TopFace>
        {/* <BottomFace />
        <BackFace />
        <RightFace />
        <LeftFace /> */}
      </Cube>
    </CubeContainer>
  );
};

export default CubeInfoMotion;
