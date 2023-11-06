import { useState, useEffect } from "react";
import {
  ContainerContactUs,
  IconContactUS,
  MessageButton,
  OnlineContactUs,
  Pulsation,
} from "./style";
import Phone from "../../assets/svg/Phone";
import Whatssap from "../../assets/svg/Whatssap";
import Email from "../../assets/svg/Email";

const ContactUs = () => {
  const [currentIcon, setCurrentIcon] = useState(0);
  const icons = [<Phone />, <Whatssap />, <Email />, <Phone />];

  useEffect(() => {
    const interval = setInterval(
      () => {
        setCurrentIcon((currentIcon + 1) % 4);
      },
      currentIcon === 3 ? 3000 : 1000
    );

    return () => clearInterval(interval);
  }, [currentIcon]);

  return (
    <ContainerContactUs>
      <MessageButton>
        <OnlineContactUs />
        <IconContactUS>{icons[currentIcon]}</IconContactUS>
        <Pulsation />
      </MessageButton>
    </ContainerContactUs>
  );
};

export default ContactUs;
