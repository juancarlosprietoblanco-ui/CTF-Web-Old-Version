import ExampleProyect from "./ExampleProyect";
import {
  Divider,
  PortfolioContainer,
  PortfolioExample,
  PortfolioHeader,
  PortfolioHeaderDefinition,
  PortfolioHeaderTitle,
  PortfolioWrapper,
} from "./style";

const Portfolio = () => {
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
          <ExampleProyect></ExampleProyect>
          <ExampleProyect></ExampleProyect> <ExampleProyect></ExampleProyect>{" "}
          <ExampleProyect></ExampleProyect> <ExampleProyect></ExampleProyect>{" "}
          <ExampleProyect></ExampleProyect> <ExampleProyect></ExampleProyect>{" "}
          <ExampleProyect></ExampleProyect>
        </PortfolioWrapper>
      </PortfolioExample>
    </PortfolioContainer>
  );
};

export default Portfolio;
