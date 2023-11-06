import Arrow from "../../assets/svg/Arrow";
import {
  Divider,
  FaqAboutUs,
  FaqContainer,
  FaqDefinition,
  FaqSection,
  FaqWrap,
  TitleFaq,
  TitleH2,
  RotatedArrow,
} from "./style";

import { useState } from "react";

const Faq = () => {
  const [isRotated, setIsRotated] = useState(Array(3).fill(false));
  const [isOpen, setIsOpen] = useState(Array(3).fill(false));

  const toggleFaq = (index: number) => {
    const rotatedCopy = [...isRotated];
    rotatedCopy[index] = !rotatedCopy[index];
    setIsRotated(rotatedCopy);

    const openCopy = [...isOpen];
    openCopy[index] = !openCopy[index];
    setIsOpen(openCopy);
  };

  const faqs = [
    {
      title: "¿Tienen un portafolio que pueda revisar?",
      detail:
        "¡Por supuesto! Estamos encantados de mostrar nuestro portafolio, el cual destaca nuestros proyectos y demuestra nuestra calidad y versatilidad.",
    },
    {
      title: "Qué plataforma o tecnologías utilizan",
      detail:
        "Nuestro equipo emplea una amplia gama de plataformas, incluyendo React.js, Angular, Vue.js y .Net Core, junto con tecnologías de punta como HTML5, CSS3 y JavaScript. Nos enfocamos en adaptar cada solución a las necesidades específicas de nuestros clientes, garantizando así un desarrollo ágil y personalizado en cada proyecto.",
    },
    {
      title:
        "¿Qué ocurre si surgen problemas después de que el sitio esté en línea?",
      detail:
        "Ofrecemos un período de garantía posterior al lanzamiento en el que cualquier fallo o problema técnico será solucionado sin coste adicional. Además, proporcionamos servicios de mantenimiento continuo según sea necesario.",
    },
  ];

  return (
    <FaqSection className="faq-section">
      <TitleH2 className="title-h2">Preguntas frecuentes</TitleH2>
      <FaqWrap className="faq-wrap">
        {faqs.map((faq, i) => (
          <FaqContainer className="faq-container" key={i}>
            <TitleFaq className="title-faq">
              <h3>{faq.title}</h3>

              <div onClick={() => toggleFaq(i)}>
                <RotatedArrow isRotated={isRotated[i]}>
                  <Arrow />
                </RotatedArrow>
              </div>
            </TitleFaq>

            {/* <Divider className="divider" /> */}
            <FaqDefinition className={isOpen[i] ? "active" : ""}>
              <br />
              <p>
                <small>{faq.detail}</small>
              </p>
            </FaqDefinition>
          </FaqContainer>
        ))}
      </FaqWrap>
      <FaqAboutUs className="faq-about-us" href="about">
        Resolvemos tus dudas
        <img src="../../../../assets/Arrow-right-white.svg" />
      </FaqAboutUs>
    </FaqSection>
  );
};

export default Faq;
