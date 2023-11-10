import {
  PortfolioContainer,
  PortfolioExample,
  PortfolioHeader,
  PortfolioHeaderDefinition,
  PortfolioHeaderTitle,
} from "./style";

const Portfolio = () => {
  return (
    <PortfolioContainer>
      <PortfolioHeader>
        <PortfolioHeaderTitle>Portfolio</PortfolioHeaderTitle>
        <PortfolioHeaderDefinition>
          Te mostramos una selección de nuestros mejores prediseños. <br />
          Elige el que más te guste entre los cientos de ejemplos.
        </PortfolioHeaderDefinition>
      </PortfolioHeader>
      <PortfolioExample>Aqui los proyectos realizados</PortfolioExample>
    </PortfolioContainer>
  );
};

export default Portfolio;
