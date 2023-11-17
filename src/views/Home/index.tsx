import React, { useEffect, useState } from "react";
import {
  Container,
  Section,
  LeftIntroduction,
  TitleIntroduction,
  DefinitionIntroduction,
  RightIntroduction,
} from "./style";
import PuzzleCTF from "./../../assets/images/puzzleCTF.png";
import WaveAnimation from "./components/wave";
import OurService from "./components/OurServices";
import Faq from "../../components/FAQ";
import ToolsProgram from "../Service/components/ToolsProgram";
import BudgetFooter from "./components/BudgetFooter";
import ContactUs from "../../components/Arcontacus";
import StepProduction from "../Service/components/StepProduction";
import AboutRedirect from "./components/AboutRedirect";
import WorkRedirect from "./components/WorkRedirect";
import PortfolioRedirect from "./components/PortfolioRedirect";

const Home: React.FC = () => {
  const imageUrls = [
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2NTk0MDQ3MzQ&ixlib=rb-1.2.1&q=80&w=400",
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [showBudgetFooter, setShowBudgetFooter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!isScrolled) {
        setIsScrolled(true);
        setTimeout(() => {
          setShowBudgetFooter(true);
        }, 1000);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isScrolled]);

  return (
    <>
      <Container title="Suscripción">
        <LeftIntroduction>
          <TitleIntroduction>
            Te ayudamos a encajar las piezas
          </TitleIntroduction>
          <DefinitionIntroduction>
            Somos especialistas en transformación digital, desarrollo de
            aplicaciones web e integración de sistemas
          </DefinitionIntroduction>
        </LeftIntroduction>
        <RightIntroduction>
          <img src={PuzzleCTF} alt="" />
        </RightIntroduction>
        <WaveAnimation />
      </Container>
      <OurService />
      <PortfolioRedirect images={imageUrls} />
      <PortfolioRedirect images={imageUrls} reverse />
      <AboutRedirect />
      <Faq />
      <WorkRedirect />
      {/* <StepProduction /> */}
      {/* <ToolsProgram /> */}
      {showBudgetFooter && <BudgetFooter />}
    </>
  );
};

export default Home;
