import { ChangeEvent, useState } from "react";
import {
  AboutContainer,
  AboutJobDefinition,
  AboutJobTitle,
  AboutJobWrap,
  AboutSection,
  Circle,
  Container,
  FormBlock,
  FormSectionJob,
  FromButton,
  FromButtonSection,
  Input,
  StyledForm,
  TextContainer,
  Textarea,
  Text,
} from "./style";
import Desktop from "../../assets/svg/Desktop";
import CTF from "../../assets/svg/CTF";
const About = () => {
  const [campoNombre, setCampoNombre] = useState("");
  const [campoApellidos, setCampoApellidos] = useState("");
  const [campoEmail, setCampoEmail] = useState("");
  const [campoTelefono, setCampoTelefono] = useState("");
  const [detallesProyecto, setDetallesProyecto] = useState("");

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Realiza alguna acción con el archivo cargado
    }
  };
  const handleAllFieldsFilled = () => {
    return (
      campoNombre !== "" &&
      campoApellidos !== "" &&
      campoEmail !== "" &&
      detallesProyecto !== "" &&
      campoTelefono !== ""
    );
  };

  const isFormReady = handleAllFieldsFilled();

  const emailRegex = /.*/;
  const onlyLettersRegex = /^[A-Za-z]+$/;
  const onlyNumbersRegex = /^\d{0,13}$/;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string>>,
    regex: RegExp
  ): void => {
    const inputValue: string = e.target.value;
    if (inputValue === "" || regex.test(inputValue)) {
      setter(inputValue);
    }
  };
  //VER EL RESULTADO
  const handleFormSubmit = () => {
    const formData = {
      Nombre: campoNombre,
      Apellidos: campoApellidos,
      Email: campoEmail,
      Teléfono: campoTelefono,
      DetallesProyecto: detallesProyecto,
    };

    const formEntries = Object.entries(formData);
    let message = "Resumen del formulario:\n";
    formEntries.forEach(([key, value]) => {
      message += `${key}: ${value}\n`;
    });

    alert(message);
  };
  const text = "CTF-CodeToFit // CTF-CodeToFit //";

  return (
    <AboutContainer>
      <AboutSection>
        <div>
          <h3>UN SOCIO FUERTE PARA DIGITALIZACIÓN DE SU NEGOCIO</h3>
          <p>
            Arrancamos en 2021 con una misión clara, proporcionar a nuestros
            clientes herramientas de calidad con las que afrontar los retos que
            se presentan en la era digital
          </p>
        </div>
        <div>
          <Container>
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
          </Container>
        </div>
      </AboutSection>

      <AboutJobWrap>
        <StyledForm method="" action="">
          <FormBlock>
            <AboutJobTitle>¿Quieres trabajar con nosotros?</AboutJobTitle>
            <AboutJobDefinition>
              En CTF - CodeToFit estamos siempre abiertos conocer personas con
              talento y pasíón por las nuevas tecnologías. ¡Nunca se sabe cuando
              pueden surgir colaboraciones!
            </AboutJobDefinition>
            <FormSectionJob>
              <Input
                type="text"
                value={campoNombre}
                placeholder="Nombre *"
                onChange={(e) =>
                  handleInputChange(e, setCampoNombre, onlyLettersRegex)
                }
              />
              <Input
                type="text"
                value={campoApellidos}
                placeholder="Apellidos *"
                onChange={(e) =>
                  handleInputChange(e, setCampoApellidos, onlyLettersRegex)
                }
              />
              <Input
                type="text"
                value={campoEmail}
                placeholder="E-mail *"
                onChange={(e) =>
                  handleInputChange(e, setCampoEmail, emailRegex)
                }
              />
              <Input
                type="text"
                value={campoTelefono}
                placeholder="Teléfono *"
                onChange={(e) =>
                  handleInputChange(e, setCampoTelefono, onlyNumbersRegex)
                }
              />
              <Input
                type="file"
                name="cvFile"
                onChange={(e) => handleFileUpload(e)}
              />
            </FormSectionJob>
            <Textarea
              placeholder="Explícanos más sobre tu proyecto *"
              value={detallesProyecto}
              onChange={(e) => setDetallesProyecto(e.target.value)}
            />
            <FromButtonSection>
              <FromButton
                disabled={!isFormReady}
                type="submit"
                onClick={handleFormSubmit}
              >
                Enviar
              </FromButton>
            </FromButtonSection>
          </FormBlock>
        </StyledForm>
      </AboutJobWrap>
    </AboutContainer>
  );
};

export default About;
