import { useRef, useState } from "react";
import ElPais from "../../../assets/images/ElPais.jpeg";

import Logo from "../../../assets/images/Captura de pantalla 2023-11-10 a las 18.46.21.png";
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

const ExampleProyect = () => {
  const [isHovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isRotated, setIsRotated] = useState(false);

  const toggleFaq = () => {
    setIsRotated(!isRotated);
    setIsOpen(!isOpen);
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
            src={ElPais}
            alt="Web Page Preview"
            isHovered={isHovered}
          />
        </InnerContainer>
        {/* <ImageCaption showText={showText}> </ImageCaption> */}
      </ExampleProyectContainer>
      <ImageCaption className={isOpen ? "active" : ""}>
        <ExampleContainer>
          <TitleExample>
            <h3> El Pais</h3>

            <div onClick={() => toggleFaq()}>
              <RotatedArrow isRotated={isRotated}>
                <Arrow />
              </RotatedArrow>
            </div>
          </TitleExample>
          <ExampleDefinition className={isOpen ? "active" : ""}>
            <br />
            <p>
              <small>Es un periodico digital, de indole de izquierda</small>
            </p>
          </ExampleDefinition>
        </ExampleContainer>
      </ImageCaption>
    </div>
  );
};

export default ExampleProyect;
