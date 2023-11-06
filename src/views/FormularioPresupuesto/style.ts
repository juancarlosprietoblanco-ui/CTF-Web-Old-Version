import styled from "styled-components";

export const FormContainer = styled.div`
  padding-top: 9rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  @media (max-width: 768px) {
    padding-top: 6rem;
  }
`;

export const TitleForm = styled.h1`
  font-weight: 600;
  font-size: 30px;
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
  font-size: 22px;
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
