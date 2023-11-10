import Logo from "../Logo";
import React, { useState, MouseEvent, useEffect } from "react";
import {
  Button,
  Container,
  NavbarHeader,
  NavbarMenu,
  NavbarWrapper,
} from "./style";
import "font-awesome/css/font-awesome.min.css";

interface CustomItem {
  label: string;
  link: string;
}

interface DropdownProps {
  label: string;
  dropdownId: string;
  activeDropdown: string | null;
  handleDropdownClick: (
    event: MouseEvent<HTMLAnchorElement>,
    dropdownId: string
  ) => void;
  customItems: CustomItem[]; // Usa el tipo CustomItem
}

const DropdownMenu: React.FC<DropdownProps> = ({
  label,
  dropdownId,
  activeDropdown,
  handleDropdownClick,
  customItems,
}) => (
  <li className="navbar-dropdown">
    <a
      href="/"
      className="dropdown-toggler"
      onClick={(e) => handleDropdownClick(e, dropdownId)}
    >
      {label} <i className="fa fa-angle-down"></i>
    </a>
    <ul
      className={`dropdown ${activeDropdown === dropdownId ? "show" : ""}`}
      id={dropdownId}
    >
      {customItems.map(
        (
          item,
          index // Asegúrate de proporcionar un key único para cada elemento
        ) => (
          <li key={index}>
            <a href={item.link}>{item.label}</a>
          </li>
        )
      )}
    </ul>
  </li>
);

const NavHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isTop = window.scrollY < 1;
      if (isTop !== scrolled) {
        setScrolled(isTop);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);
  const toggleMenu = (dropdownId: string) => {
    if (activeDropdown === dropdownId) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdownId);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleDropdownClick = (
    event: MouseEvent<HTMLAnchorElement>,
    dropdownId: string
  ) => {
    event.preventDefault(); // Evitar la navegación
    toggleMenu(dropdownId);
  };

  const customItemsForCategories: CustomItem[] = [
    { label: "Custom Action 1", link: "/action1" },
    { label: "Custom Action 2", link: "/action2" },
  ];

  const customItemsForBlog: CustomItem[] = [
    { label: "Custom Blog Category 1", link: "/blog1" },
    { label: "Custom Blog Category 2", link: "/blog2" },
  ];

  return (
    <NavbarWrapper>
      <Container scrolled={scrolled}>
        <NavbarHeader>
          <Button
            className="navbar-toggler "
            onClick={() => {
              toggleMobileMenu();
            }}
          >
            <i className="fa fa-bars" aria-hidden="true"></i>
          </Button>
          <Logo></Logo>
        </NavbarHeader>

        <NavbarMenu
          scrolled={scrolled}
          className={isMobileMenuOpen ? "active" : ""}
        >
          <ul className="navbar-nav">
            {/* <DropdownMenu
              label="Categories"
              dropdownId="my-dropdown-id"
              activeDropdown={activeDropdown}
              handleDropdownClick={handleDropdownClick}
              customItems={customItemsForCategories}
            />
            <DropdownMenu
              label="Blog"
              dropdownId="blog"
              activeDropdown={activeDropdown}
              handleDropdownClick={handleDropdownClick}
              customItems={customItemsForBlog}
            /> */}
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
  );
};

export default NavHeader;
