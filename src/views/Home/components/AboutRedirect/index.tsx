import { Link } from "react-router-dom";
import {
  AboutMainDefinition,
  AboutMainTitle,
  AboutMainWrap,
  ButtonAbout,
  Circle,
  Container,
  DivImgAbout,
  Text,
  Logo,
  TextContainer,
  Wrap,
} from "./style";
import Desktop from "../../../../assets/svg/Desktop";
import CTFLogo from "../../../../assets/images/CTF-LogoCompleto.png";

const AboutRedirect = () => {
  const text = "CTF-CodeToFit // CTF-CodeToFit //";

  return (
    <AboutMainWrap>
      <Wrap>
        <AboutMainTitle>
          UN SOCIO FUERTE PARA DIGITALIZACIÓN DE SU NEGOCIO
        </AboutMainTitle>
        <AboutMainDefinition>
          No dejamos nada al azar a la hora de digitalizar su negocio.
        </AboutMainDefinition>
      </Wrap>
      <DivImgAbout>
        <img src={CTFLogo} alt="" />
        {/* <Desktop /> */}
      </DivImgAbout>
      <Wrap>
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
      {/* <Container>
        <Circle>
          <CTF />
          <TextContainer>
            {text.split("").map((char, i) => (
              <Text key={i} style={{ transform: `rotate(${i * 10.3}deg)` }}>
                {char}
              </Text>
            ))}
          </TextContainer>
        </Circle>
      </Container> */}
    </AboutMainWrap>
  );
};
export default AboutRedirect;
