import { StyledLink } from "./style";

interface ExternalLinkProps {
  href: string;
  children: string;
}

const ExternalLink = ({ href, children }: ExternalLinkProps) => {
  return (
    <StyledLink href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </StyledLink>
  );
};

export default ExternalLink;
