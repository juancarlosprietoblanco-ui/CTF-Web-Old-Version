import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    fonts: {
      stack: string;
      medium: string;
    };
    colors: {
      principal: {
        codetofit: string;
        secondary: string;
        terciary: string;
        bold: string;
        green: string;
        orion: string;
        vanth: string;
        moon: string;
        ceres: string;
        eris: string;
        sirius: string;
        abell: string;
        air: string;
        pure: string;
        grey: string;
        black: string;
      };
      extra: {
        whatsapp: string;
        phone: string;
        mail: string;
        earth: string;
        crab: string;
        volans: string;
        sword: string;
        omega: string;
        cygnus: string;
        corvus: string;
        canes: string;
        antares: string;
        mars: string;
        success: string;
        sirius: string;
      };
    };
    breakpoints: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      xxl: string;
      xg: string;
    };
  }
}
