import {
  ButtonWorRedirect,
  ImgWorkRedirect,
  WorkRedirectContent,
  WorkRedirectDefinition,
  WorkRedirectImg,
  WorkRedirectSection,
  WorkRedirectTitle,
} from "./style";
import DevCode from "../../../../assets/images/DevCode.png";
import LogoCompleto from "../../../../assets/images/CTF-LogoCompleto.png";
import { Link } from "react-router-dom";
const WorkRedirect = () => {
  return (
    <WorkRedirectContent>
      <WorkRedirectSection>
        <WorkRedirectTitle>¿Quieres trabajar con nosotros?</WorkRedirectTitle>
        <WorkRedirectDefinition>
          En CTF - CodeToFit estamos siempre abiertos conocer personas con
          talento y pasíón por las nuevas tecnologías. ¡Nunca se sabe cuando
          pueden surgir colaboraciones!
        </WorkRedirectDefinition>
        <WorkRedirectDefinition>
          <b>100% remoto</b>
        </WorkRedirectDefinition>
        <Link to="/about">
          <ButtonWorRedirect>Join us</ButtonWorRedirect>
        </Link>
      </WorkRedirectSection>
      <WorkRedirectImg>
        <ImgWorkRedirect src={DevCode} alt="DevCode Logo" />
      </WorkRedirectImg>
      <WorkRedirectSection>
        {/* <WorkRedirectTitle>¿Quieres trabajar con nosotros?</WorkRedirectTitle> */}
        <WorkRedirectDefinition>
          Tenemos proyectos de todo tipo, pero fundamentalmente, trabajamos con
          las siguientes tecnologías
        </WorkRedirectDefinition>
        <WorkRedirectDefinition>
          <b>Frontend</b> React, Angular, Vue.js, Blazor.
        </WorkRedirectDefinition>
        <WorkRedirectDefinition>
          <b>Backend</b> .NetCore, .Net, PHP.
        </WorkRedirectDefinition>
        <WorkRedirectDefinition>
          <b>Data base, Devops & Cloud</b> SQL Server, Azure
        </WorkRedirectDefinition>
      </WorkRedirectSection>
    </WorkRedirectContent>
  );
};
export default WorkRedirect;
