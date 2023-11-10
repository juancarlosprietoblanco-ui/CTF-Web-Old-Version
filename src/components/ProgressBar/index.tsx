import { useEffect, useState } from "react";
import {
  Circle,
  Container,
  ContainerProgress,
  DefinitionProgressBar,
  DefinitionStepText,
  NumberStepText,
  Progress,
  ProgressContainer,
  StepText,
  StepTextContainer,
  StepTextProgress,
  TitleProgressBar,
  TitleStepText,
  TopProgressBar,
} from "./style";

const ProgresBar = () => {
  const [currentActive, setCurrentActive] = useState(1);
  const totalCircles = 7;
  const textArrayLeft = [
    [
      "Comprender y Materializar tu Visión",
      "Nuestro proceso comienza con una escucha atenta para comprender tus metas y objetivos. Realizamos un análisis exhaustivo de tu audiencia objetivo y evaluamos a tus competidores en línea.",
      "",
    ],
    ["", "", "Paso 2"],
    [
      "Diseño del Proyecto",
      "Nuestro equipo se reúne contigo para comprender tus preferencias y referencias en el sector. Te presentamos varias opciones de diseño web entre las cuales puedes elegir la que más te guste para tu proyecto.",
    ],
    ["", "", "Paso 4"],
    [
      "Publicación y Lanzamiento",
      "Una vez que estés satisfecho con la versión final de tu página web, procedemos a su publicación. ¡Felicidades! Ahora tus clientes pueden acceder a tu sitio web y explorar tus productos o servicios.",
    ],
    ["", "", "Paso 6"],
    [
      "Publicación y Lanzamiento",
      "Te entregamos una versión preliminar de tu sitio web para que la revises. Si consideras que es necesario hacer ajustes o modificaciones, estamos listos para realizarlos para garantizar que el resultado final cumpla con tus expectativas.",
    ],
  ];
  const textArrayRight = [
    ["", "", "Paso 1"],
    [
      "Propuesta Personalizada y Presupuesto Transparente",
      "A partir del análisis previo, presentamos una propuesta completa. Todo lo discutido se documenta en un presupuesto detallado para evitar sorpresas futuras.",
    ],
    ["", "", "Paso 3"],
    [
      "Revision y retroalimetnacion ",
      "Te entregamos una vision preliminar de tu proyecto para que la revises. si consideras que es necesario hacer ajustes o modificaciones, estamos listos para realiarlos para garantizar el resultado final cumpla con tus expectativas.",
    ],
    ["", "", "Paso 5"],
    [
      "Revisión y Retroalimentación",
      "Te entregamos una versión preliminar de tu proyecto para que la revises. Si consideras que es necesario hacer ajustes o modificaciones, estamos listos para realizarlos y garantizar que el resultado final cumpla con tus expectativas.",
    ],
    ["", "", "Paso 7"],
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Obtén la altura total del documento considerando el tamaño de la ventana
      const documentHeight = Math.max(
        document.body.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.clientHeight,
        document.documentElement.scrollHeight,
        document.documentElement.offsetHeight
      );
      const windowHeight = window.innerHeight;
      const maxScroll = documentHeight - windowHeight;
      const minScroll = 0;

      const scrolled = window.scrollY;

      const validScrolled = Math.min(Math.max(scrolled, minScroll), maxScroll);

      const percentScrolled = validScrolled / maxScroll;

      const activeStep = Math.ceil(percentScrolled * (totalCircles - 1)) + 1;

      setCurrentActive(activeStep);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Container>
      <TopProgressBar>
        <TitleProgressBar>Detalle del Proceso de Creación</TitleProgressBar>
        <DefinitionProgressBar>
          Nuestro proceso de trabajo garantiza una relación colaborativa y
          eficiente se enfoca en brindar soluciones a medida para satisfacer las
          necesidades específicas de nuestros clientes, asegurando transparencia
          y compromiso en cada paso del proceso.
        </DefinitionProgressBar>
      </TopProgressBar>
      <ContainerProgress>
        <StepTextContainer textPosition={"right"}>
          <StepTextProgress
            style={{
              height: `${((currentActive - 1) / (totalCircles - 1)) * 100}%`,
            }}
          />
          {textArrayLeft.map((text, index) => (
            <StepText key={index} hasStep={text[1] !== ""}>
              <TitleStepText>{text[0]}</TitleStepText>
              <DefinitionStepText>{text[1]}</DefinitionStepText>
              {text[2] && <NumberStepText>{text[2]}</NumberStepText>}
            </StepText>
          ))}
        </StepTextContainer>
        <ProgressContainer>
          <Progress
            style={{
              height: `${((currentActive - 1) / totalCircles) * 100}%`,
            }}
          />
          {Array.from({ length: totalCircles }, (_, index) => (
            <Circle
              key={index}
              className={totalCircles - index === currentActive ? "active" : ""}
            >
              {index + 1}
            </Circle>
          ))}
        </ProgressContainer>
        <StepTextContainer textPosition={"left"}>
          <StepTextProgress
            style={{
              height: `${((currentActive - 1) / (totalCircles - 1)) * 100}%`,
            }}
          />
          {textArrayRight.map((text, index) => (
            <StepText key={index} hasStep={text[1] !== ""}>
              <TitleStepText>{text[0]}</TitleStepText>
              <DefinitionStepText>{text[1]}</DefinitionStepText>
              {text[2] && <NumberStepText>{text[2]}</NumberStepText>}
            </StepText>
          ))}
        </StepTextContainer>
      </ContainerProgress>
    </Container>
  );
};
export default ProgresBar;
