import Logo from "../../../assets/images/Captura de pantalla 2023-11-10 a las 18.46.21.png";
import { ExampleProyectContainer, ExampleProyectImage } from "./style";

const ExampleProyect = () => {
  return (
    <ExampleProyectContainer>
      <ExampleProyectImage src={Logo} alt="" />
    </ExampleProyectContainer>
  );
};

export default ExampleProyect;
