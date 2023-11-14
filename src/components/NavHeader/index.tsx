import Logo from "../Logo";
import React, { useState, MouseEvent, useEffect } from "react";
import {
  Container,
  Icon,
  Link,
  List,
  ListItem,
  NavBlack,
  NavBtn,
  NavRed,
  NavWhite,
  NavbarHeader,
  NavbarMenu,
  NavbarWrapper,
  OpenBtn,
} from "./style";

const NavHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleScroll = () => {
      const isTop = window.scrollY > 100;
      if (isTop !== scrolled) {
        setScrolled(isTop);
      }
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [scrolled]);

  const [navVisible, setNavVisible] = useState(true);

  const handleOpenNav = () => {
    setNavVisible(false);
  };

  const handleCloseNav = () => {
    setNavVisible(true);
  };

  return (
    <>
      {isMobile ? (
        <NavbarWrapper>
          <Container scrolled={scrolled}>
            <NavbarHeader>
              <Logo />
              <OpenBtn onClick={handleOpenNav}>
                <Icon color={"pure"} size={"50px"}>
                  &#9776;
                </Icon>
              </OpenBtn>
            </NavbarHeader>
          </Container>
          <NavBlack className="nav-black" visible={navVisible}>
            <NavRed className="nav-red" visible={navVisible}>
              <NavWhite className="nav-white" visible={navVisible}>
                <NavBtn className="nav-btn close-btn" onClick={handleCloseNav}>
                  <Icon color={"codetofit"} size={"25px"}>
                    &#10006;
                  </Icon>
                </NavBtn>

                <Logo />

                <List className="list">
                  <ListItem>
                    <Link href="/service">Servicio</Link>
                  </ListItem>
                  <ListItem>
                    <Link href="/portfolio">Porfolio</Link>
                  </ListItem>
                  <ListItem>
                    <Link href="/about">About</Link>
                  </ListItem>
                  <ListItem>
                    <Link href="/FormularioPresupuesto">Contact</Link>
                  </ListItem>
                </List>
              </NavWhite>
            </NavRed>
          </NavBlack>
        </NavbarWrapper>
      ) : (
        <NavbarWrapper>
          <Container scrolled={scrolled}>
            <NavbarHeader>
              <Logo />
            </NavbarHeader>

            <NavbarMenu scrolled={scrolled}>
              <ul className="navbar-nav">
                <li>
                  <a href="/service">Servicio</a>
                </li>
                <li>
                  <a href="/portfolio">Porfolio</a>
                </li>
                <li>
                  <a href="/about">About</a>
                </li>
                <li>
                  <a href="/FormularioPresupuesto">Contact</a>
                </li>
              </ul>
            </NavbarMenu>
          </Container>
        </NavbarWrapper>
      )}
    </>
  );
};

export default NavHeader;
