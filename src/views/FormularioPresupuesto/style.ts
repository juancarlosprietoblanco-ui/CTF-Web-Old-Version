import styled from "styled-components";

export const FormContainer = styled.div`
  padding: 9rem 0 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  @media (max-width: 768px) {
    padding: 6rem 0 4rem;
  }
`;

export const TitleForm = styled.h1`
  font-weight: 600;
  font-size: 30px;
  padding: 0 2rem;
`;
export const SubTitleForm = styled.h2`
  font-weight: 500;
  font-size: 26px;
`;
export const DefinitionForm = styled.div`
  display: flex;
  font-weight: 500;
  font-size: 17px;
  color: #666;
  padding: 0 10%;
`;

export const FormSectionPersonalContactFirst = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  width: 100%;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;
export const RequiredColor = styled.div`
  color: red;
`;

export const FormSectionPersonalContactSecond = styled.div`
  display: grid;
  flex-direction: column;
  width: 100%;
  gap: 20px;
  @media (min-width: 768px) {
  }
`;

export const SubFormSectionPersonalContactSecond = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  width: 100%;
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const FormSectionHelp = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

export const FormWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;
export const FormBlock = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
`;

export const StyledForm = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
`;

export const Input = styled.input`
  background-color: #eee;
  border-radius: 10px;
  border-width: 1px;
  font-size: 14px;
  padding: 16px;
  width: 100%;
`;

export const Select = styled.select`
  background-color: #eee;
  border-radius: 10px;
  border-width: 1px;
  font-size: 14px;
  padding: 16px;
  width: 100%;
`;
export const CheckboxDiv = styled.div``;
export const CheckboxInput = styled.input`
  width: 20px; /* Ajusta el tamaño del checkbox */
  height: 20px;
`;

export const CheckBoxSection = styled.div``;
export const CheckboxContainer = styled.label`
  display: block;
  position: relative;
  padding-left: 35px;
  margin-bottom: 12px;
  cursor: pointer;
  font-size: 17px;
  user-select: none;
`;

export const StyledCheckbox = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  height: 25px;
  width: 25px;
  background-color: #eee;
  border-radius: 15px;
  border: 1px solid black;
`;

export const Checkmark = styled.span`
  position: absolute;
  left: 9px;
  top: 5px;
  width: 5px;
  height: 10px;
  border: 1px solid white;
  border-width: 0 3px 3px 0;
  transform: rotate(45deg);
  display: none;
`;
export const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;

  &:checked + ${StyledCheckbox} {
    background-color: ${({ theme }) =>
      theme.colors.principal.codetofit || "#eee"};
  }
  &:checked + ${StyledCheckbox} ${Checkmark} {
    display: block;
  }
`;
export const CheckboxLabel = styled.label``;

export const Textarea = styled.textarea`
  width: 100%;
  height: 200px;
  background-color: #eee;
  border-radius: 10px;
  padding: 16px;
  resize: none;
  overflow: hidden;
`;

export const FormPrivacy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const FormPrivacyText = styled.div`
  display: flex;
`;

export const FromButtonSection = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`;

export const FromButton = styled.button`
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? "0.5" : "1")};
  padding: 0.3em 1em;
  color: ${({ theme }) => theme.colors.principal.pure};
  border-radius: 10px;
  border: none;
  font-size: 19px;
  font-weight: 600;
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
`;
