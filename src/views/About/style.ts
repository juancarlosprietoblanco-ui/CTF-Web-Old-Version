import styled from "styled-components";

export const AboutContainer = styled.div`
  /* padding: 8rem 0; */
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.principal.terciary};
`;

export const AboutJobWrap = styled.div``;
export const AboutJobTitle = styled.h2``;
export const AboutJobDefinition = styled.p``;
export const FormBlock = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
`;
export const FormSectionJob = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  width: 100%;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;
export const StyledForm = styled.form`
  background-color: ${({ theme }) => theme.colors.principal.pure};
  margin: 2rem;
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
export const Textarea = styled.textarea`
  width: 100%;
  height: 200px;
  background-color: #eee;
  border-radius: 10px;
  padding: 16px;
  resize: none;
  overflow: hidden;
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

export const AboutSection = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.terciary};
  padding: 8rem 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;
