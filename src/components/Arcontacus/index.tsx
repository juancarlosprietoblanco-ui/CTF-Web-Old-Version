import { useState, useEffect } from "react";
import {
  BGbackground,
  ContainerContactUs,
  DotAnimationPulse,
  IconContactUS,
  MessageButton,
  MessageContact,
  OnlineContactUs,
  Pulsation,
  TypeContactContainer,
  TypeContactHeader,
} from "./style";
import Phone from "../../assets/svg/Phone";
import Whatssap from "../../assets/svg/Whatssap";
import Email from "../../assets/svg/Email";

const messages = [
  "¡Hola!",
  <>
    <DotAnimationPulse></DotAnimationPulse>
    <DotAnimationPulse></DotAnimationPulse>
    <DotAnimationPulse></DotAnimationPulse>
  </>,
  "¿Podemos ayudarte?",
  <>
    <DotAnimationPulse></DotAnimationPulse>
    <DotAnimationPulse></DotAnimationPulse>
    <DotAnimationPulse></DotAnimationPulse>
  </>,
];

const ContactUs = () => {
  const [currentIcon, setCurrentIcon] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const icons = [<Phone />, <Whatssap />, <Email />, <Phone />];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIcon((prevIcon) => (prevIcon + 1) % 4);
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const [showMessage, setShowMessage] = useState(true);

  const toggleMessage = () => {
    setShowMessage(!showMessage);
  };
  return (
    <ContainerContactUs>
      <MessageButton onClick={toggleMessage}>
        {showMessage ? (
          <MessageContact>{messages[currentMessageIndex]}</MessageContact>
        ) : (
          <TypeContactContainer showMessage={showMessage}>
            <TypeContactHeader>¿Cómo quieres contactarnos?</TypeContactHeader>
            <div>
              <Whatssap />
              Whatsapp
            </div>
            <div>
              <Phone />
              Te llamamos
            </div>
            <div>
              <BGbackground>
                <Email />
              </BGbackground>
              Quiero que me asesoren
            </div>
            <div>
              <Email />
              Enviar un email
            </div>
          </TypeContactContainer>
        )}
        <OnlineContactUs />
        <IconContactUS>{icons[currentIcon]}</IconContactUS>
        <Pulsation />
      </MessageButton>
    </ContainerContactUs>
  );
};

export default ContactUs;
