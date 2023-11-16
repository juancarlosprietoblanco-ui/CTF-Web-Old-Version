import { useState, useRef, FC } from "react";

import {
  ExampleContainer,
  ExampleDefinition,
  ExampleProyectContainer,
  ImageCaption,
  ImagePreview,
  InnerContainer,
  Overlay,
  RotatedArrow,
  TitleExample,
} from "./style";
import Arrow from "../../../assets/svg/Arrow";

interface ProjectData {
  id: number; // Añade un identificador único para cada proyecto

  title: string;
  imageSrc: string;
  description: string;
}

interface ProjectData {
  id: number;
  title: string;
  imageSrc: string;
  description: string;
}

interface ExampleProyectProps {
  projectData: ProjectData;
  onToggle: (projectId: number | null) => void;
  isOpen: boolean;
}

const ExampleProyect: FC<ExampleProyectProps> = ({
  projectData,
  onToggle,
  isOpen,
}) => {
  const [isHovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRotated, setIsRotated] = useState(false);

  const toggleExample = () => {
    onToggle(projectData.id);
    setIsRotated(!isRotated);
  };

  return (
    <div>
      <ExampleProyectContainer
        ref={containerRef}
        onMouseOver={() => setHovered(true)}
        onMouseOut={() => setHovered(false)}
      >
        <Overlay />
        <InnerContainer>
          <ImagePreview
            src={projectData.imageSrc}
            alt="Web Page Preview"
            isHovered={isHovered}
          />
        </InnerContainer>
      </ExampleProyectContainer>
      <ImageCaption className={isOpen ? "active" : ""}>
        <ExampleContainer>
          <TitleExample>
            <h3>{projectData.title}</h3>
            <div onClick={() => toggleExample()}>
              <RotatedArrow isRotated={isRotated}>
                <Arrow />
              </RotatedArrow>
            </div>
          </TitleExample>
          <ExampleDefinition className={isOpen ? "active" : ""}>
            <p>
              <small>{projectData.description}</small>
            </p>
          </ExampleDefinition>
        </ExampleContainer>
      </ImageCaption>
    </div>
  );
};

export default ExampleProyect;
