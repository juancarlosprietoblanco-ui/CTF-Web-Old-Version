import { useState, useEffect } from "react";
import {
  ContainerContactUs,
  DotAnimationPulse,
  IconContactUS,
  MessageButton,
  MessageContact,
  OnlineContactUs,
  Pulsation,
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

  return (
    <ContainerContactUs>
      <MessageButton>
        <MessageContact>{messages[currentMessageIndex]}</MessageContact>
        <OnlineContactUs />
        <IconContactUS>{icons[currentIcon]}</IconContactUS>
        <Pulsation />
      </MessageButton>
    </ContainerContactUs>
  );
};

export default ContactUs;
