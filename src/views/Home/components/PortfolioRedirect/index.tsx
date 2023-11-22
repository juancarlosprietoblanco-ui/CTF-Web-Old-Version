import { Link } from "react-router-dom";
import ImgPortfolio from "./components";
import {
  ImgPortfolioContainer,
  PortfolioRedirectContainer,
  PortfolioWrapper,
} from "./style";
import ButtonCTF from "../../../../components/Button";

const imageUrls = [
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
  "https://images.unsplash.csom/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
];

const PortfolioRedirect = () => {
  return (
    <PortfolioRedirectContainer>
      <ImgPortfolioContainer>
        <ImgPortfolio images={imageUrls} />
        {/* <ImgPortfolio images={imageUrls} reverse /> */}
      </ImgPortfolioContainer>
      <PortfolioWrapper>
        <p>
          Con un equipo de profesionales altamente calificados, nos esforzamos
          por superar las expectativas de nuestros clientes en cada proyecto.
        </p>
        <p>
          Explore nuestro portfolio para descubrir algunos de los proyectos
          destacados que hemos completado. Demostramos nuestro compromiso con la
          excelencia y la satisfacción del cliente.
        </p>
        <ButtonCTF to="/portfolio" buttonText="Ver Nuestro Portfolio" />
      </PortfolioWrapper>
    </PortfolioRedirectContainer>
  );
};
export default PortfolioRedirect;
