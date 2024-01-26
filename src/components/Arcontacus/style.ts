import styled, { keyframes } from "styled-components";

const pulse = keyframes`
 0% {
		transform: scale(0.95);
		box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.7);
	}

	70% {
		transform: scale(1);
		box-shadow: 0 0 0 10px rgba(0, 0, 0, 0);
	}

	100% {
		transform: scale(0.95);
		box-shadow: 0 0 0 0 rgba(0, 0, 0, 0);
	}

`;

const animate1 = keyframes` 0% {
    transform: translateY(-.3rem);
  }
  100% {
    transform: translateY(.3rem);
  }`;

export const ContainerContactUs = styled.div`
  bottom: 20px;
  right: 20px;
  z-index: 10000;
  position: fixed !important;
  height: 70px;
  opacity: 1;
  animation-duration: 1s;
  /* animation-fill-mode: both; */
`;

export const MessageButton = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.black};
  cursor: pointer;
  border-radius: 50px;
  height: 70px;
  min-width: 70px;
`;

export const OnlineContactUs = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.green};
  position: absolute;
  top: 6px;
  right: 6px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  z-index: 1;
`;

export const IconContactUS = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.pure};
  width: 50px;
  height: 50px;
  top: 10px;
  right: 10px;
  border-radius: 50px;
  position: absolute;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 20000;
`;

export const Pulsation = styled.div`
  background-color: ${({ theme }) => theme.colors.principal.black};
  width: 100%;
  height: 100%;
  border-radius: 50px;
  position: relative;
  z-index: 0;
  animation: ${pulse} 2s infinite;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 50px;
    background-color: ${({ theme }) => theme.colors.principal.black};
    animation: ${pulse} 2s infinite;
    animation-delay: 0.5s;
  }
`;

export const MessageContact = styled.div`
  display: flex;
  min-height: 47px;
  padding: 14px 20px 14px;
  align-items: center;
  justify-content: center;
  gap: 2px;
  white-space: nowrap;
  color: grey;
  position: absolute; /* Agrega esta línea */
  top: -54px; /* Ajusta esta coordenada según tus necesidades */
  right: 16%; /* Ajusta esta coordenada según tus necesidades */
  background: white;
  border-radius: 7px;
  box-shadow: 1px 12px 33px rgba(0, 0, 0, 0.5);

  &::before {
    border: 10px solid white;
    content: "";
    border-left-color: transparent;
    border-bottom-color: transparent;
    border-right-color: transparent;
    position: absolute;
    bottom: -18px;
    right: 15px;
    /* transform: rotate(-8deg); */
  }
`;

export const DotAnimationPulse = styled.div`
  background-color: grey;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  &:nth-of-type(1) {
    animation: ${animate1} 0.4s alternate infinite linear;
  }
  &:nth-of-type(2) {
    animation: ${animate1} 0.4s 0.13s alternate infinite linear;
  }
  &:nth-of-type(3) {
    animation: ${animate1} 0.4s 0.26s alternate infinite linear;
  }
`;
interface TopContainerProps {
  top: string;
}
const appearFromBottom = keyframes`
  from {
    transform: translateY(-20%);
    
  }
  to {
    transform: translateY(0%);
    
  }
`;

export const TypeContactSection = styled.div``;

export const TypeContactContainer = styled.div<TopContainerProps>`
  display: flex;
  animation: ${appearFromBottom} 0.5s ease;
  z-index: 30000;
  background-color: white;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  color: grey;
  position: absolute;
  top: ${(props) => props.top};
  right: 16%;
  border-radius: 7px;
  box-shadow: 1px 12px 33px rgba(0, 0, 0, 0.5);

  &::before {
    border: 10px solid white;
    content: "";
    border-left-color: transparent;
    border-bottom-color: transparent;
    border-right-color: transparent;
    position: absolute;
    bottom: -18px;
    right: 15px;
  }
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
interface BgColorProps {
  theme: {
    colors: {
      principal: Record<string, string>;
      extra: Record<string, string>;
    };
  };
  palette: keyof BgColorProps["theme"]["colors"];
  color: keyof BgColorProps["theme"]["colors"][keyof BgColorProps["theme"]["colors"]];
}
export const BGbackground = styled.div<BgColorProps>`
  background-color: ${({ theme, palette, color }) =>
    theme.colors[palette][color]};

  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  width: 40px;
  height: 40px;
`;

export const TypeContactSectionLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 10px 1rem;

  font-size: 15px;
  color: ${({ theme }) => theme.colors.principal.black};
  font-weight: 500;

  &:hover {
    cursor: pointer;
    background-color: ${({ theme }) => theme.colors.principal.terciary};
  }
`;

export const CloseTypeContactSection = styled.div<TopContainerProps>`
  background-color: ${({ theme }) => theme.colors.principal.black};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  height: 25px;
  width: 25px;
  border-radius: 50%;
  position: absolute;
  top: ${(props) => props.top};
  right: 10px;
  cursor: pointer;
  &:hover {
    transform: rotate(180deg); /* Rotar 180 grados en hover */
  }

  &:not(:hover) {
    transform: rotate(
      0deg
    ); /* Volver a la posición original cuando no está en hover */
  }
`;

export const TypeContactSectionForm = styled.div`
  display: flex;
  flex-direction: column;
`;

// FORMULARIO
export const FormSection = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  /* gap: 20px; */
  width: 100%;
`;

export const Input = styled.input`
  background-color: #eee;
  border-radius: 10px;
  border-width: 1px;
  font-size: 14px;
  padding: 16px;
  width: 100%;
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
`;

export const FromButtonContact = styled.button`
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
