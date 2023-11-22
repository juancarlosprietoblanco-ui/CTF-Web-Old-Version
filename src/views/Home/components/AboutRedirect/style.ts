import styled, { keyframes } from "styled-components";

export const AboutMainContainer = styled.div`
  padding: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #e4edf0;
  @media (max-width: 768px) {
  }
`;
export const AboutMainWrap = styled.div`
  display: grid;
  max-width: 80%;
  /* margin: 5rem; */
  grid-template-columns: 1fr 1fr;
  background-color: #e4edf0;
  padding: 3rem 0;
  gap: 2rem;
  /* border-radius: 15px; */
  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    /* margin: 2rem; */
  }
`;
export const AboutMainTitle = styled.h1`
  color: ${({ theme }) => theme.colors.principal.codetofit};
  text-align: center;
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
  /* justify-content: center; */
  /* align-items: center; */
`;
export const DivImgAbout = styled.div`
  display: flex;
  /* align-items: center; */
  /* justify-content: center; */
  @media (max-width: 768px) {
  }
`;

export const ImgAboutLogo = styled.img`
  max-height: 200px;
  @media (max-width: 1000px) {
    width: 300px;
  }
`;

// export const Container = styled.div`
//   margin: 0;
//   padding: 0;
//   box-sizing: border-box;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// `;

// export const Circle = styled.div`
//   position: relative;
//   width: 200px;
//   height: 200px;
//   border-radius: 100vmax;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// `;

// export const Logo = styled.div`
//   position: absolute;
//   width: 140px;
//   height: 140px;
//   background: url(CTFLogo);
//   background-size: cover;
//   border-radius: 100vmax;
//   background-position: center;
// `;

// export const textRotation = keyframes`
//   to {
//     transform: rotate(360deg);
//   }
// `;
// export const TextContainer = styled.div`
//   position: absolute;
//   width: 100%;
//   height: 100%;
//   font-family: consolas;
//   color: #000;
//   font-size: 17px;
//   animation: ${textRotation} 8s linear infinite;
// `;

// export const Text = styled.p`
//   position: absolute;
//   left: 50%;
//   font-size: 1.2em;
//   transform-origin: 0 100px;
// `;
