import { useState, useEffect } from "react";
import {
  BGbackground,
  CloseTypeContactSection,
  ContainerContactUs,
  DotAnimationPulse,
  IconContactUS,
  MessageButton,
  MessageContact,
  OnlineContactUs,
  Pulsation,
  TypeContactContainer,
  TypeContactHeader,
  TypeContactSection,
} from "./style";
import Phone from "../../assets/svg/Phone";
import Whatssap from "../../assets/svg/Whatssap";
import Email from "../../assets/svg/Email";
import CloseSymbol from "../../assets/svg/CloseSymbol";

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
  const [showMessage, setShowMessage] = useState(true);
  const [callMe, setCallMe] = useState(false);
  const [emailMe, setEmailMe] = useState(false);
  const [showTypeContact, setShowTypeContact] = useState(false);

  const icons = [<Phone />, <Whatssap />, <Email />, <Phone />];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIcon((prevIcon) => (prevIcon + 1) % 4);
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const openTypeContact = () => {
    setShowMessage(false);
    setShowTypeContact(true);

    setEmailMe(false);
    setCallMe(false);
  };

  const closeTypeContact = () => {
    setShowMessage(false);
    setShowTypeContact(false);
    setEmailMe(false);
    setCallMe(false);
  };

  const openCallMe = () => {
    setCallMe(true);
    setShowMessage(false);
    setShowTypeContact(false);
    setEmailMe(false);
  };

  const openEmailMe = () => {
    setEmailMe(true);
    setShowMessage(false);
    setShowTypeContact(false);
    setCallMe(false);
  };

  const openShowTypeContact = () => {
    setShowTypeContact(true);
  };
  return (
    <ContainerContactUs>
      <MessageButton onClick={openTypeContact}>
        <OnlineContactUs />
        <IconContactUS>{icons[currentIcon]}</IconContactUS>
        <Pulsation />
      </MessageButton>
      {showMessage && (
        <MessageContact>{messages[currentMessageIndex]}</MessageContact>
      )}
      {showTypeContact && (
        <>
          <CloseTypeContactSection onClick={closeTypeContact}>
            <CloseSymbol />
          </CloseTypeContactSection>
          <TypeContactContainer>
            <TypeContactHeader>¿Cómo quieres contactarnos?</TypeContactHeader>
            <TypeContactSection>
              <BGbackground>
                <Whatssap />
              </BGbackground>
              Whatsapp
            </TypeContactSection>
            <TypeContactSection onClick={openCallMe}>
              <BGbackground>
                <Phone />
              </BGbackground>
              Te llamamos
            </TypeContactSection>
            <TypeContactSection>
              <BGbackground>
                <Email />
              </BGbackground>
              Quiero que me asesoren
            </TypeContactSection>
            <TypeContactSection onClick={openEmailMe}>
              <BGbackground>
                <Email />
              </BGbackground>
              Enviar un email
            </TypeContactSection>
          </TypeContactContainer>
        </>
      )}
      {emailMe && (
        <>
          <CloseTypeContactSection onClick={closeTypeContact}>
            <CloseSymbol />
          </CloseTypeContactSection>
          <div>OpenEmail</div>
        </>
      )}
      {callMe && (
        <>
          <CloseTypeContactSection onClick={closeTypeContact}>
            <CloseSymbol />
          </CloseTypeContactSection>
          <div>OpenPhone</div>
        </>
      )}
    </ContainerContactUs>
  );
};

export default ContactUs;
