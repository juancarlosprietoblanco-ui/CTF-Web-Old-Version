import { Link } from "react-router-dom";
import {
  FooterCodeToFit,
  FooterDescription,
  FooterDetail,
  LinkBar,
  LinkLi,
} from "./style";

const links = [
  { text: "Inicio", url: "/" },
  { text: "Servicios", url: "/contact" },
  { text: "Contact Us", url: "/contact" },
  { text: "Carreras", url: "/contact" },
  { text: "Politica de cookies", url: "/PoliticaDeCookies" },
];

const footerDescriptions = [
  "Copyright © 2021 Todos los derechos reservados",
  "Diseño y desarrollo CTF - Codetofit",
];

function Footer() {
  return (
    <FooterCodeToFit>
      <LinkBar>
        {links.map((link, index) => (
          <LinkLi key={index}>
            <Link to={link.url}>{link.text}</Link>
          </LinkLi>
        ))}
      </LinkBar>
      <FooterDetail>
        {footerDescriptions.map((description, index) => (
          <FooterDescription key={index}>{description}</FooterDescription>
        ))}
      </FooterDetail>
    </FooterCodeToFit>
  );
}

export default Footer;
