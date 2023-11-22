import { Link } from "react-router-dom";
import { Button } from "./style";

interface ButtonCTFProps {
  to: string;
  buttonText: string;
}

const ButtonCTF: React.FC<ButtonCTFProps> = ({ to, buttonText }) => {
  return (
    <Button>
      <Link to={to}>{buttonText}</Link>
    </Button>
  );
};

export default ButtonCTF;
