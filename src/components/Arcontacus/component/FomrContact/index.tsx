// import { useState } from "react";
// import {
//   CheckboxContainer,
//   Checkmark,
//   FormSection,
//   FromButtonContact,
//   FromButtonSectionContact,
//   HiddenCheckbox,
//   Input,
//   StyledCheckbox,
//   StyledFormContact,
// } from "./style";

// const onlyLettersRegex = /^[A-Za-z]+$/;
// const onlyNumbersRegex = /^\d{0,13}$/;
// const emailRegex = /.*/;

// export const FormContact = () => {
//   const [currentIcon, setCurrentIcon] = useState(0);
//   const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
//   const [showMessage, setShowMessage] = useState(true);
//   const [callMe, setCallMe] = useState(false);
//   const [emailMe, setEmailMe] = useState(false);
//   const [showTypeContact, setShowTypeContact] = useState(false);
//   const [campoNombre, setCampoNombre] = useState("");
//   const [campoEmail, setCampoEmail] = useState("");
//   const [campoTelefono, setCampoTelefono] = useState("");
//   const [isChecked, setIsChecked] = useState(false);
//   const [detallesProyecto, setDetallesProyecto] = useState("");

//   const handleAllFieldsFilled = () => {
//     return (
//       campoNombre !== "" &&
//       campoEmail !== "" &&
//       campoTelefono !== "" &&
//       detallesProyecto !== "" &&
//       isChecked
//     );
//   };

//   const handlePrivacyCheckboxChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setIsChecked(e.target.checked);
//   };

//   const isFormReady = handleAllFieldsFilled();

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement>,
//     setter: React.Dispatch<React.SetStateAction<string>>,
//     regex: RegExp
//   ): void => {
//     const inputValue: string = e.target.value;
//     if (inputValue === "" || regex.test(inputValue)) {
//       setter(inputValue);
//     }
//   };
//   //VER EL RESULTADO
//   const handleFormSubmit = () => {
//     const formData = {
//       Nombre: campoNombre,
//       Email: campoEmail,
//       Teléfono: campoTelefono,
//       // DetallesProyecto: detallesProyecto,
//     };

//     const formEntries = Object.entries(formData);
//     let message = "Resumen del formulario:\n";
//     formEntries.forEach(([key, value]) => {
//       message += `${key}: ${value}\n`;
//     });

//     alert(message);
//   };
//   return (
//     <>
//       <FormSection>
//         <div>Nombre</div>

//         <Input
//           type="text"
//           placeholder="Nombre *"
//           onChange={(e) =>
//             handleInputChange(e, setCampoNombre, onlyLettersRegex)
//           }
//         />
//         <div>Email</div>
//         <Input
//           type="text"
//           placeholder="E-mail *"
//           onChange={(e) => handleInputChange(e, setCampoEmail, emailRegex)}
//         />
//         <div>Teléfono</div>
//         <Input
//           type="text"
//           placeholder="Teléfono *"
//           onChange={(e) =>
//             handleInputChange(e, setCampoTelefono, onlyNumbersRegex)
//           }
//         />

//         <CheckboxContainer>
//           Acepto política de privacidad
//           <HiddenCheckbox
//             type="checkbox"
//             checked={isChecked}
//             onChange={handlePrivacyCheckboxChange}
//           />
//           <StyledCheckbox>
//             <Checkmark />
//           </StyledCheckbox>
//         </CheckboxContainer>
//         <FromButtonSectionContact>
//           <FromButtonContact
//             disabled={isFormReady}
//             type="submit"
//             onClick={handleFormSubmit}
//           >
//             Enviar
//           </FromButtonContact>
//         </FromButtonSectionContact>
//       </FormSection>
//     </>
//   );
// };

// export default FormContact;
import React, { useState, ChangeEvent, FormEvent } from "react";
import {
  CheckboxContainer,
  Checkmark,
  FormSection,
  FromButtonContact,
  FromButtonSectionContact,
  HiddenCheckbox,
  Input,
  RequiredColor,
  StyledCheckbox,
  Textarea,
  TypeContactDiv,
  TypeContactHeader,
  TypeContactTitle,
} from "./style";

interface Field {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  regex?: RegExp;
  required?: boolean;
  requieredSymbol?: string;
  textArea?: boolean;
}

interface GenericFormProps {
  fields: Field[];
  onSubmit: (formData: Record<string, string>) => void;
  contactTitle: string;
  requieredSymbol?: string;
}

const GenericForm: React.FC<GenericFormProps> = ({
  fields,
  contactTitle,
  requieredSymbol,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleInputChange =
    (name: string) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const inputValue = e.target.value;
      setFormData((prevData) => ({
        ...prevData,
        [name]: inputValue,
      }));
    };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <FormSection onSubmit={handleFormSubmit}>
      <TypeContactHeader>{contactTitle}</TypeContactHeader>
      {fields.map((field) => (
        <TypeContactDiv key={field.name}>
          <TypeContactTitle>
            {field.label} <RequiredColor>{field.requieredSymbol}</RequiredColor>
          </TypeContactTitle>
          {field.textArea ? (
            <Textarea
              name={field.name}
              value={formData[field.name] || ""}
              placeholder={field.placeholder}
              onChange={handleInputChange(field.name)}
              required={field.required}
            />
          ) : (
            <Input
              type={field.type}
              name={field.name}
              value={formData[field.name] || ""}
              placeholder={field.placeholder}
              onChange={handleInputChange(field.name)}
              required={field.required}
            />
          )}
        </TypeContactDiv>
      ))}
      <CheckboxContainer>
        <TypeContactTitle>
          Acepto política de privacidad
          <HiddenCheckbox
            type="checkbox"
            //  checked={isChecked}
            //  onChange={handlePrivacyCheckboxChange}
          />
          <StyledCheckbox>
            <Checkmark />
          </StyledCheckbox>
          <RequiredColor>*</RequiredColor>
        </TypeContactTitle>
      </CheckboxContainer>
      <FromButtonSectionContact>
        <FromButtonContact
          // disabled={isFormReady}
          type="submit"
          onClick={handleFormSubmit}
        >
          Enviar
        </FromButtonContact>
      </FromButtonSectionContact>
    </FormSection>
  );
};

export default GenericForm;
