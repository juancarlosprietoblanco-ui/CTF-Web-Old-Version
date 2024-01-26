import styled from "styled-components";

// FORMULARIO
export const FormSection = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;
  width: 100%;
`;
export const TypeContactHeader = styled.div`
  text-align: center;
  padding: 18px 15px;
  color: ${({ theme }) => theme.colors.principal.pure};
  font-size: 17px;
  width: 100%;
  border-top-left-radius: 7px;
  border-top-right-radius: 7px;
  background-color: ${({ theme }) => theme.colors.principal.black};
`;
export const TypeContactTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  color: ${({ theme }) => theme.colors.principal.black};
`;
export const TypeContactDiv = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 1rem;
  gap: 3px;
`;

export const RequiredColor = styled.p`
  /* color: ${({ theme }) => theme.colors.principal.bold}; */
  color: red;
`;

export const Input = styled.input`
  background-color: #eee;
  border-radius: 10px;
  border-width: 1px;
  font-size: 14px;
  padding: 16px;
  width: 100%;
`;

export const Textarea = styled.textarea`
  background-color: #eee;
  border-radius: 10px;
  border-width: 1px;
  font-size: 14px;
  padding: 16px;
  width: 100%;
  resize: none;
  height: 100px;
`;

export const StyledFormContact = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
`;

export const FromButtonSectionContact = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
  padding: 0 1rem;
`;

export const FromButtonContact = styled.button`
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? "0.5" : "1")};
  padding: 0.3em 1em;
  color: ${({ theme }) => theme.colors.principal.pure};
  border-radius: 10px;
  border: none;
  font-size: 19px;
  width: 100%;
  font-weight: 600;
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
`;
export const CheckboxContainer = styled.label`
  display: block;
  position: relative;
  padding-left: 35px;
  margin-bottom: 12px;
  cursor: pointer;
  font-size: 17px;
  user-select: none;
  margin: 0 1rem;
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
