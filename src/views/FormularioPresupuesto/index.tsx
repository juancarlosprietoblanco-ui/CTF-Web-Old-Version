import { useState } from "react";
import {
  CheckBoxSection,
  CheckboxContainer,
  Checkmark,
  DefinitionForm,
  FormBlock,
  FormContainer,
  FormPrivacy,
  FormPrivacyText,
  FormSectionHelp,
  FormSectionPersonalContactFirst,
  FormSectionPersonalContactSecond,
  FromButton,
  FromButtonSection,
  HiddenCheckbox,
  Input,
  RequiredColor,
  Select,
  StyledCheckbox,
  StyledForm,
  SubFormSectionPersonalContactSecond,
  SubTitleForm,
  Textarea,
  TitleForm,
} from "./style";

const FormularioPresupuesto = () => {
  const [tipo, setTipo] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [selectedCheckbox, setSelectedCheckbox] = useState<number | null>(null);
  const [campoNombre, setCampoNombre] = useState("");
  const [campoApellidos, setCampoApellidos] = useState("");
  const [campoEmail, setCampoEmail] = useState("");
  const [campoTelefono, setCampoTelefono] = useState("");
  const [campoEmpresa, setCampoEmpresa] = useState("");
  const [campoNif, setCampoNif] = useState("");
  const [campoPoblacion, setCampoPoblacion] = useState("");
  const [campoProvincia, setCampoProvincia] = useState("");
  const [search, setSearch] = useState("");
  const [detallesProyecto, setDetallesProyecto] = useState("");

  const [arrayCheckboxes, setArrayCheckboxes] = useState([
    false,
    false,
    false,
    false,
  ]);

  const onlyLettersRegex = /^[A-Za-z]+$/;
  const onlyNumbersRegex = /^\d{0,13}$/;
  const nifNieRegex = /^[a-zA-Z]{0,1}[0-9]{0,8}[a-zA-Z]{0,1}$/;
  const emailRegex = /.*/;

  const checkboxes = [
    "Consultoría tecnológica",
    "Desarrollo de aplicaciones",
    "Integración de sistemas",
    "Otros",
  ];
  const handleSearch = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSearch(event.target.value);
  };
  const handleCheckboxChange = (index: number) => {
    const updatedCheckboxes = arrayCheckboxes.map((checkbox, i) =>
      i === index ? !checkbox : checkbox
    );
    setArrayCheckboxes(updatedCheckboxes);
    setSelectedCheckbox(index);
  };

  const handlePrivacyCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setIsChecked(e.target.checked);
  };
  const isNombreEmpresaRequired = tipo === "Empresa";

  const handleAllFieldsFilled = () => {
    return (
      campoNombre !== "" &&
      campoApellidos !== "" &&
      campoEmail !== "" &&
      campoTelefono !== "" &&
      (!isNombreEmpresaRequired ||
        (isNombreEmpresaRequired && campoEmpresa !== "")) &&
      campoNif !== "" &&
      tipo !== "" &&
      campoPoblacion !== "" &&
      campoProvincia !== "" &&
      search !== "" &&
      detallesProyecto !== "" &&
      isChecked
    );
  };

  const handleCheckboxSectionFilled = () => {
    return arrayCheckboxes.some((checkbox) => checkbox);
  };

  const isFormReady = handleAllFieldsFilled() && handleCheckboxSectionFilled();

  const handleTipoChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTipo(event.target.value);
  };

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
      Tipo: tipo,
      Empresa: campoEmpresa,
      NIF: campoNif,
      Población: campoPoblacion,
      Provincia: campoProvincia,
      CheckboxSeleccionado:
        selectedCheckbox !== null ? checkboxes[selectedCheckbox] : "",
      CómoConocido: search,
      DetallesProyecto: detallesProyecto,
    };

    const formEntries = Object.entries(formData);
    let message = "Resumen del formulario:\n";
    formEntries.forEach(([key, value]) => {
      message += `${key}: ${value}\n`;
    });

    // alert(message);
  };

  return (
    <FormContainer>
      <TitleForm>Formulario para presupuesto</TitleForm>
      <DefinitionForm>
        Rellena el siguiente formulario y te realizaremos el presupuesto en la
        máxima brevedad posible.
      </DefinitionForm>
      <StyledForm method="" action="">
        <FormBlock>
          <SubTitleForm>Persona de contacto</SubTitleForm>
          <FormSectionPersonalContactFirst>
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
              onChange={(e) => handleInputChange(e, setCampoEmail, emailRegex)}
            />
            <Input
              type="text"
              value={campoTelefono}
              placeholder="Teléfono *"
              onChange={(e) =>
                handleInputChange(e, setCampoTelefono, onlyNumbersRegex)
              }
            />
          </FormSectionPersonalContactFirst>
        </FormBlock>
        <FormBlock>
          <SubTitleForm>Datos de empresa, autónomo o particular</SubTitleForm>
          <FormSectionPersonalContactSecond>
            <SubFormSectionPersonalContactSecond>
              <Select value={tipo} onChange={handleTipoChange}>
                <option value="" disabled selected>
                  ¿Eres? *
                </option>
                <option value="Empresa">Empresa</option>
                <option value="Autónomo">Autónomo</option>
                <option value="Particular">Particular</option>
              </Select>
              {isNombreEmpresaRequired && (
                <Input
                  type="text"
                  value={campoEmpresa}
                  placeholder="Nombre de empresa *"
                  onChange={(e) => setCampoEmpresa(e.target.value)}
                />
              )}
            </SubFormSectionPersonalContactSecond>
            <SubFormSectionPersonalContactSecond>
              {isNombreEmpresaRequired ? (
                <Input
                  type="text"
                  value={campoNif}
                  placeholder="NIF Empresa *"
                  maxLength={9}
                  onChange={(e) =>
                    handleInputChange(e, setCampoNif, nifNieRegex)
                  }
                />
              ) : (
                <Input
                  type="text"
                  value={campoNif}
                  placeholder="NIF *"
                  maxLength={9}
                  onChange={(e) =>
                    handleInputChange(e, setCampoNif, nifNieRegex)
                  }
                />
              )}
            </SubFormSectionPersonalContactSecond>
            <SubFormSectionPersonalContactSecond>
              <Input
                type="text"
                value={campoPoblacion}
                placeholder="Población *"
                onChange={(e) =>
                  handleInputChange(e, setCampoPoblacion, onlyLettersRegex)
                }
              />
              <Input
                type="text"
                value={campoProvincia}
                placeholder="Provincia *"
                onChange={(e) =>
                  handleInputChange(e, setCampoProvincia, onlyLettersRegex)
                }
              />
            </SubFormSectionPersonalContactSecond>
          </FormSectionPersonalContactSecond>
        </FormBlock>

        <FormSectionHelp>
          <FormBlock>
            <SubTitleForm>En que podemos ayudarte</SubTitleForm>
            <DefinitionForm>
              Interesado(a) en: <RequiredColor> *</RequiredColor>
            </DefinitionForm>
            <CheckBoxSection>
              {checkboxes.map((label, index) => (
                <CheckboxContainer key={index}>
                  {label}
                  <HiddenCheckbox
                    type="checkbox"
                    checked={selectedCheckbox === index}
                    onChange={() => handleCheckboxChange(index)}
                  />
                  <StyledCheckbox>
                    <Checkmark />
                  </StyledCheckbox>
                </CheckboxContainer>
              ))}
            </CheckBoxSection>
          </FormBlock>
        </FormSectionHelp>
        <FormBlock>
          <Textarea
            placeholder="Explícanos más sobre tu proyecto *"
            value={detallesProyecto}
            onChange={(e) => setDetallesProyecto(e.target.value)}
          />
          <FormSectionPersonalContactFirst>
            <FormPrivacy>
              <FormPrivacyText>
                Consentimiento <RequiredColor>*</RequiredColor>
              </FormPrivacyText>
              <CheckboxContainer>
                He leído y acepto política de privacidad
                <HiddenCheckbox
                  type="checkbox"
                  checked={isChecked}
                  onChange={handlePrivacyCheckboxChange}
                />
                <StyledCheckbox>
                  <Checkmark />
                </StyledCheckbox>
              </CheckboxContainer>
            </FormPrivacy>
            <Select value={search} onChange={handleSearch}>
              <option value="" disabled selected>
                ¿Cómo nos has conocido? *
              </option>
              <option value="Buscador Google">Buscador Google</option>
              <option value="Redes Sociales">Redes Sociales</option>
              <option value="A través de otra página web">
                A través de otra página web
              </option>
              <option value="Recomendación de amigo o conocido">
                Recomendación de amigo o conocido
              </option>
              <option value="Otro">Otro</option>
            </Select>
          </FormSectionPersonalContactFirst>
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
    </FormContainer>
  );
};

export default FormularioPresupuesto;
