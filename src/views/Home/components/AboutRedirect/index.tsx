import { Link } from "react-router-dom";
import {
  AboutMainDefinition,
  AboutMainTitle,
  AboutMainWrap,
  ButtonAbout,
  DivImgAbout,
  Wrap,
} from "./style";
import Desktop from "../../../../assets/svg/Desktop";

const AboutRedirect = () => {
  return (
    <AboutMainWrap>
      <Wrap>
        <AboutMainTitle>
          UN SOCIO FUERTE PARA DIGITALIZACIÓN DE SU NEGOCIO
        </AboutMainTitle>
        <AboutMainDefinition>
          No dejamos nada al azar a la hora de digitalizar su negocio.
        </AboutMainDefinition>
        <AboutMainDefinition>
          CodeToFit le ofrece un soporte completo, desde el análisis, el diseño
          de la solución hasta la implementación. Conoce nuestro equipo y
          obtendrá un socio fuerte en su camino hacia el futuro digital de su
          negocio
        </AboutMainDefinition>
        <ButtonAbout>
          <Link to={"/FormularioPresupuesto"}> Contactanos</Link>
        </ButtonAbout>
      </Wrap>
      <DivImgAbout>
        <Desktop />
      </DivImgAbout>
    </AboutMainWrap>
  );
};
export default AboutRedirect;
