import { useState } from "react";
import {
  CheckBoxSection,
  CheckboxContainer,
  Checkmark,
  DefinitionForm,
  FormBlock,
  FormContainer,
  FormSectionHelp,
  FormSectionPersonalContactFirst,
  FormSectionPersonalContactSecond,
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

  const handleTipoChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTipo(event.target.value);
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
            <Input type="text" value="" placeholder="Nombre *" />
            <Input type="text" value="" placeholder="Apellidos *" />
            <Input type="text" value="" placeholder="E-mail *" />
            <Input type="text" value="" placeholder="Teléfono *" />
          </FormSectionPersonalContactFirst>
        </FormBlock>
        <FormBlock>
          <SubTitleForm>Datos de empresa, autónomo o particular</SubTitleForm>
          <FormSectionPersonalContactSecond>
            <SubFormSectionPersonalContactSecond>
              <Select value={tipo} onChange={handleTipoChange}>
                <option value="">¿Eres? *</option>
                <option value="Empresa">Empresa</option>
                <option value="Autónomo">Autónomo</option>
                <option value="Particular">Particular</option>
              </Select>
              {tipo === "Empresa" && (
                <Input type="text" value="" placeholder="Nombre de empresa *" />
              )}
            </SubFormSectionPersonalContactSecond>
            <SubFormSectionPersonalContactSecond>
              {tipo === "Empresa" ? (
                <Input type="text" value="" placeholder="NIF Empresa *" />
              ) : (
                <Input type="text" value="" placeholder="NIF *" />
              )}
            </SubFormSectionPersonalContactSecond>
            <SubFormSectionPersonalContactSecond>
              <Input type="text" value="" placeholder="Población *" />
              <Input type="text" value="" placeholder="Provincia *" />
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
              <CheckboxContainer>
                Consultoría tecnológica
                <HiddenCheckbox type="checkbox" />
                <StyledCheckbox>
                  <Checkmark />
                </StyledCheckbox>
              </CheckboxContainer>
              <CheckboxContainer>
                Desarrollo de aplicaciones
                <HiddenCheckbox type="checkbox" />
                <StyledCheckbox>
                  <Checkmark />
                </StyledCheckbox>
              </CheckboxContainer>
              <CheckboxContainer>
                Integración de sistemas
                <HiddenCheckbox type="checkbox" />
                <StyledCheckbox>
                  <Checkmark />
                </StyledCheckbox>
              </CheckboxContainer>
              <CheckboxContainer>
                Otros <HiddenCheckbox type="checkbox" />
                <StyledCheckbox>
                  <Checkmark />
                </StyledCheckbox>
              </CheckboxContainer>
            </CheckBoxSection>
          </FormBlock>
        </FormSectionHelp>
        <FormBlock>
          <Textarea placeholder="Explícanos más sobre tu proyecto *" />
          <FormSectionPersonalContactFirst>
            <CheckboxContainer>
              <p>
                He leído y acepto política de privacidad
                <RequiredColor> *</RequiredColor>
              </p>
              <HiddenCheckbox type="checkbox" />
              <StyledCheckbox>
                <Checkmark />
              </StyledCheckbox>
            </CheckboxContainer>
            <Select>
              <option value="">¿Cómo nos has conocido? *</option>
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
          <button type="submit">Enviar</button>
        </FormBlock>
      </StyledForm>
    </FormContainer>
  );
};

export default FormularioPresupuesto;
