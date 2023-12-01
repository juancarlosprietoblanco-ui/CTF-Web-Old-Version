import { useState, useEffect } from "react";
import {
  BGbackground,
  CloseTypeContactSection,
  ContainerContactUs,
  DotAnimationPulse,
  FormSection,
  IconContactUS,
  Input,
  MessageButton,
  MessageContact,
  OnlineContactUs,
  Pulsation,
  StyledFormContact,
  TypeContactContainer,
  TypeContactHeader,
  TypeContactSection,
  TypeContactSectionForm,
} from "./style";
import Phone from "../../assets/svg/Phone";
import Whatssap from "../../assets/svg/Whatssap";
import Email from "../../assets/svg/Email";
import CloseSymbol from "../../assets/svg/CloseSymbol";
import GenericForm from "./component/FomrContact";
// import FormContact from "./component/FomrContact";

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
  const fieldsCall = [
    {
      name: "nombre",
      label: "Nombre",
      type: "text",
      placeholder: "Nombre *",
      regex: /^[A-Za-z]+$/,
      required: true,
    },
    {
      name: "telefono",
      label: "Teléfono",
      type: "text",
      placeholder: "Teléfono *",
      regex: /^\d{0,13}$/,
      required: true,
      requieredSymbol: "*",
    },
    {
      name: "email",
      label: "Email",
      type: "text",
      placeholder: "Indícanos tu email",
      required: true,
      requieredSymbol: "*",
    },
  ];

  const fieldsEmail = [
    {
      name: "nombre",
      label: "¿Cómo te llamas?",
      type: "text",
      placeholder: "Nombre *",
      regex: /^[A-Za-z]+$/,
      required: true,
    },
    {
      name: "email",
      label: "Email",
      type: "text",
      placeholder: "Indícanos tu email *",
      regex: /^\d{0,13}$/,
      required: true,
      requieredSymbol: "*",
    },
    {
      name: "mensaje",
      label: "Mensaje",
      type: "text",
      placeholder: "Escribenos tu mensaje",
      required: true,
      requieredSymbol: "*",
    },
  ];
  const [currentIcon, setCurrentIcon] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(true);
  const [callMe, setCallMe] = useState(false);
  const [emailMe, setEmailMe] = useState(false);
  const [showTypeContact, setShowTypeContact] = useState(false);
  const [campoNombre, setCampoNombre] = useState("");
  const [campoEmail, setCampoEmail] = useState("");
  const [campoTelefono, setCampoTelefono] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [detallesProyecto, setDetallesProyecto] = useState("");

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

  const handleSubmit = () => {
    alert(3);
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
          <CloseTypeContactSection onClick={closeTypeContact} top="-340px">
            <CloseSymbol />
          </CloseTypeContactSection>
          <TypeContactContainer top="-300px">
            <TypeContactHeader>¿Cómo quieres contactarnos?</TypeContactHeader>
            <TypeContactSection>
              <BGbackground palette="extra" color="whatsapp">
                <Whatssap color="white" />
              </BGbackground>
              Whatsapp
            </TypeContactSection>
            <TypeContactSection onClick={openCallMe}>
              <BGbackground palette="extra" color="phone">
                <Phone color="white" />
              </BGbackground>
              Te llamamos
            </TypeContactSection>
            <TypeContactSection>
              <BGbackground palette="extra" color="mail">
                <Email color="white" />
              </BGbackground>
              Quiero que me asesoren
            </TypeContactSection>
            <TypeContactSection onClick={openEmailMe}>
              <BGbackground palette="principal" color="black">
                <Email color="white" />
              </BGbackground>
              Enviar un email
            </TypeContactSection>
          </TypeContactContainer>
        </>
      )}
      {emailMe && (
        <>
          <div>
            <CloseTypeContactSection onClick={closeTypeContact} top="-485px">
              <CloseSymbol />
            </CloseTypeContactSection>
            <TypeContactContainer top="-448px">
              <GenericForm
                contactTitle={"Escribenos un email"}
                fields={fieldsEmail}
                onSubmit={handleSubmit}
              />
              ;
            </TypeContactContainer>
          </div>
        </>
      )}
      {callMe && (
        <div>
          <CloseTypeContactSection onClick={closeTypeContact} top="-485px">
            <CloseSymbol />
          </CloseTypeContactSection>
          <TypeContactContainer top="-448px">
            <GenericForm
              contactTitle={"¡Te llamamos! Deja tu número de teléfono."}
              fields={fieldsCall}
              onSubmit={handleSubmit}
            />
            ;
          </TypeContactContainer>
        </div>
      )}
    </ContainerContactUs>
  );
};

export default ContactUs;
