import Aplication from "../../../../assets/svg/Aplication";
import Design from "../../../../assets/svg/Design";
import System from "../../../../assets/svg/System";
import { ServiceItem } from "../../../../components/ServiceItem";
import {
  ServiceItems,
  ServiceItemsContainer,
  ServiceItemsHead,
  ServiceItemsWrapper,
} from "./style";

const OurService = () => {
  return (
    <ServiceItemsContainer>
      <ServiceItemsWrapper>
        <ServiceItemsHead>
          Con nuestros servicios alcanzarás todas tus metas
        </ServiceItemsHead>
        <ServiceItems>
          <ServiceItem
            imageUrl={<Design />}
            title="Diseño a medida"
            description="Creamos diseños web personalizados. Cada sitio web es único y se diseña después de analizar detenidamente a tu competencia."
          />
          <ServiceItem
            imageUrl={<Aplication />}
            title="Aplicaciones a medida"
            description="Realizamos desarrollos de aplicaciones a medida, para ajustar las necesidades particulares de su empresa a los nuevos retos tecnólógicos."
          />
          <ServiceItem
            imageUrl={<System />}
            title="Integración de sistemas"
            description="Integramos las aplicaciones de su empresa con terceros, utilizando los estandares existentes, tanto en la nube como en sus propios servidores."
          />{" "}
          {/* <ServiceItem
            imageUrl={<System />}
            title="Integración de sistemas"
            description="Integramos las aplicaciones de su empresa con terceros, utilizando los estandares existentes, tanto en la nube como en sus propios servidores."
          />{" "}
          <ServiceItem
            imageUrl={<System />}
            title="Integración de sistemas"
            description="Integramos las aplicaciones de su empresa con terceros, utilizando los estandares existentes, tanto en la nube como en sus propios servidores."
          />{" "}
          <ServiceItem
            imageUrl={<System />}
            title="Soporte Técnico"
            description="Integramos las aplicaciones de su empresa con terceros, utilizando los estandares existentes, tanto en la nube como en sus propios servidores."
          /> */}
        </ServiceItems>
      </ServiceItemsWrapper>
    </ServiceItemsContainer>
  );
};

export default OurService;
