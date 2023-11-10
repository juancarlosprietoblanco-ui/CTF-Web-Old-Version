import styled from "styled-components";

export const AboutContainer = styled.div`
  padding: 8rem;
  display: flex;
  flex-direction: column;
  gap: 4rem;
`;

export const AboutMainWrap = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: 1fr 1fr;
  background-color: #e4edf0;
  padding: 3rem;
  border-radius: 15px;
`;
export const AboutMainTitle = styled.h1`
  color: ${({ theme }) => theme.colors.principal.codetofit};
`;
export const AboutMainDefinition = styled.p``;

export const ButtonAbout = styled.button`
  width: fit-content;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 16px;
  border-radius: 15px;
  color: ${({ theme }) => theme.colors.principal.pure};
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
`;
export const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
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
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
`;

export const DivImgAbout = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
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
