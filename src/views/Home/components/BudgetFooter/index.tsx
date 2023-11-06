import { Link } from "react-router-dom";
import { BudgetFooterButton, BudgetFooterContainer } from "./style";

const BudgetFooter = () => {
  return (
    <BudgetFooterContainer>
      <BudgetFooterButton>
        <Link to={"/FormularioPresupuesto"}> SOLICITAR PRESUPUESTO</Link>
      </BudgetFooterButton>
    </BudgetFooterContainer>
  );
};

export default BudgetFooter;
