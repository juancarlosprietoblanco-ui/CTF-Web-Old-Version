import { Link } from "react-router-dom";
import {
  AboutMainDefinition,
  AboutMainTitle,
  AboutMainWrap,
  ButtonAbout,
  DivImgAbout,
  Wrap,
  AboutMainContainer,
  ImgAboutLogo,
} from "./style";
import Desktop from "../../../../assets/svg/Desktop";
import CTFLogo from "../../../../assets/images/CTF-LogoCompleto.png";
import ButtonCTF from "../../../../components/Button";

const AboutRedirect = () => {
  const text = "CTF-CodeToFit // CTF-CodeToFit //";

  return (
    <AboutMainContainer>
      <AboutMainTitle>
        UN SOCIO FUERTE PARA DIGITALIZACIÓN DE SU NEGOCIO
      </AboutMainTitle>
      <AboutMainWrap>
        <Wrap>
          <AboutMainDefinition>
            Desde análisis de competencia hasta la web más avanzada, innovativa
            y eficaz del mercado.
          </AboutMainDefinition>
          <AboutMainDefinition>
            Definimos, diseñamos y programamos completamente su sitio web que
            contribuya a dar una imagen profesional a su empresa.
          </AboutMainDefinition>
          <AboutMainDefinition>
            Conocénos, cuentanos tu proyecto, tu idea, y la hacemos
            <b> realidad</b>.
          </AboutMainDefinition>
          <ButtonCTF to="/FormularioPresupuesto" buttonText="Contactanos" />
        </Wrap>
        <DivImgAbout>
          <ImgAboutLogo src={CTFLogo} alt="" />
          {/* <Desktop /> */}
        </DivImgAbout>
        {/* 
        <Wrap>
          <AboutMainDefinition>
            Conócenos, cuentanos tu proyecto, tu idea, y la hacemos
            <b> realidad</b>.
          </AboutMainDefinition>
          <ButtonCTF to="/FormularioPresupuesto" buttonText="Contactanos" />
        </Wrap> */}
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
    </AboutMainContainer>
  );
};
export default AboutRedirect;
