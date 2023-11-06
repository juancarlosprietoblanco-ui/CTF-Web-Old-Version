import { CodeToFitImg, CompanyName, LogoContent } from "./style";
import CodeToFitLogo from "./../../assets/images/CodeToFit.png";

const Logo = () => {
  return (
    <LogoContent>
      <CodeToFitImg src={CodeToFitLogo} alt="CodeToFit" />
      <CompanyName href="../">CODETOFIT</CompanyName>
    </LogoContent>
  );
};

export default Logo;
