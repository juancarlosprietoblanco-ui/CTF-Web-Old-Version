import { useState } from "react";
import ExampleProyect from "./ExampleProyect";
import TEST from "../../assets/images/ElPais.jpeg";
import {
  Divider,
  PortfolioContainer,
  PortfolioExample,
  PortfolioHeader,
  PortfolioHeaderDefinition,
  PortfolioHeaderTitle,
  PortfolioWrapper,
} from "./style";

const projects = [
  {
    id: 1,
    title: "El Pais",
    imageSrc: TEST,
    description: "Es un periódico digital, de índole de izquierda.",
  },
  {
    id: 2,
    title: "El Pais",
    imageSrc: TEST,
    description: "HELLOO HELLOO HELLO.",
  },
  {
    id: 3,
    title: "El Pais",
    imageSrc: TEST,
    description: "Es un periódico digital, de índole de izquierda.",
  },
  {
    id: 4,
    title: "El Pais",
    imageSrc: TEST,
    description: "Es un periódico digital, de índole de izquierda.",
  },
];

const Portfolio = () => {
  const [openProject, setOpenProject] = useState<number | null>(null); // Cambia el tipo a number

  const handleToggle = (projectId: number | null) => {
    setOpenProject((prevOpenProject) =>
      prevOpenProject === projectId ? null : projectId
    );
  };

  return (
    <PortfolioContainer>
      <PortfolioHeader>
        <PortfolioHeaderTitle title={true}>
          Portafolio
          <Divider title={true} />
        </PortfolioHeaderTitle>
        <PortfolioHeaderDefinition>
          En esta página mostramos una selección de algunos de los trabajos que
          hemos ido realizando con plena dedicación, y de los cuales, nos
          sentimos orgullosos de poder mostrar a modo de ejemplo e inspiración.
        </PortfolioHeaderDefinition>
      </PortfolioHeader>
      <PortfolioExample>
        <PortfolioHeaderTitle title={false}>
          Algunos de nuestros proyectos
          <Divider title={false} />
        </PortfolioHeaderTitle>
        <PortfolioWrapper>
          {projects.map((project) => (
            <ExampleProyect
              key={project.id}
              projectData={project}
              onToggle={handleToggle}
              isOpen={openProject === project.id}
            />
          ))}
        </PortfolioWrapper>
      </PortfolioExample>
    </PortfolioContainer>
  );
};

export default Portfolio;
