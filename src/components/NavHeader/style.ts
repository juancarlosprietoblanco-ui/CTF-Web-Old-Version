import styled from "styled-components";
interface NavbarWrapperProps {
  scrolled: boolean;
}

export const Container = styled.nav<NavbarWrapperProps>`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding-left: 3rem;
  padding-right: 3rem;
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
  /* background-color: ${({ theme, scrolled }) =>
    scrolled ? theme.colors.principal.codetofit : "none"}; */
  @media (max-width: 768px) {
    padding-left: 1rem;
    padding-right: 1rem;
    background-color: ${({ theme }) => theme.colors.principal.codetofit};
  }
`;

export const NavbarWrapper = styled.nav``;

export const NavbarHeader = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    width: 100%;
    display: flex;

    justify-content: space-between;
  }

  .navbar-toggler {
    cursor: pointer;
    border: none;
    display: none;
    outline: none;

    span {
      height: 2px;
      width: 22px;
      background-color: lighten(35%);
      display: block;
      margin-bottom: 0.2rem;
      &:not(:last-child) {
        margin-bottom: 0.2rem;
      }
    }
  }

  > a {
    font-weight: 500;
    color: #3c4250;
  }
`;

export const NavbarMenu = styled.div<NavbarWrapperProps>`
  display: flex;
  align-items: center;
  flex-basis: auto;
  flex-grow: 1;

  @media (max-width: 768px) {
    background-color: ${({ theme }) => theme.colors.principal.pure};
  }

  @media (max-width: 768px) {
    display: none;
    text-align: center;
  }

  &.active {
    display: flex !important;
  }

  .navbar-nav {
    margin-left: auto;
    flex-direction: row;
    display: flex;
    padding-left: 0;
    margin-bottom: 0;
    list-style: none;

    @media (max-width: 768px) {
      width: 100%;
      display: block;
      border-top: 1px solid #eee;
      margin-top: 1rem;
    }

    > li {
      > a {
        color: ${({ theme, scrolled }) =>
          scrolled
            ? theme.colors.principal.pure
            : theme.colors.principal.black};
        text-decoration: none;
        display: inline-block;
        padding: 0.5rem 1rem;
        font-size: 24px;

        &:hover {
          color: #66f;
        }

        @media (max-width: 768px) {
          border-bottom: 1px solid #eceef3;
        }
      }

      &.active {
        a {
          color: #66f;
        }
      }
    }

    .navbar-dropdown {
      .dropdown {
        position: absolute;
        background-color: #fff;
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        min-width: 160px;
        width: auto;
        white-space: nowrap;
        box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
        border-radius: 0.75rem;
        z-index: 999999;
        display: none;

        @media (max-width: 768px) {
          position: relative;
          box-shadow: none;
        }

        li {
          a {
            color: #3c4250;
            padding: 0.25rem 1rem;
            display: block;
          }
        }

        &.show {
          display: block !important;
        }
      }
    }

    .dropdown > .separator {
      height: 1px;
      width: 100%;
      margin: 9px 0;
      background-color: #eceef3;
    }
  }
`;

export const Button = styled.button`
  background-color: ${({ theme }) => theme.colors.principal.codetofit};
  font-size: 32px;
  color: ${({ theme }) => theme.colors.principal.pure};
`;

export const OpenBtn = styled.button`
  z-index: 1000;
  border: none;
  background-color: transparent;
  cursor: pointer;
  font-size: 20px;
`;

export const Logo = styled.img`
  width: 200px;
`;

export const Text = styled.p`
  text-transform: uppercase;
`;

export const NavBtn = styled.button`
  border: none;
  background-color: transparent;
  cursor: pointer;
  font-size: 20px;
  opacity: 0.3;
  position: absolute;
  top: 100px;
  right: 20px;
`;

export const NavBlack = styled.div<{ visible?: boolean }>`
  background-color: #053745;
  width: 60%;
  max-width: 480px;
  min-width: 320px;
  position: fixed;
  top: 0;
  left: 100%;
  z-index: 1000;
  height: 100vh;
  transform: translateX(${(props) => (props.visible ? "0" : "-100%")});
  transition: transform 0.3s ease-in-out;
`;

export const NavRed = styled.div<{ visible?: boolean }>`
  background-color: #568192;
  width: 95%;
  transition-delay: 0.2s;
  position: fixed;
  top: 0;
  left: 100%;
  z-index: 1000;
  height: 100vh;
  transform: translateX(${(props) => (props.visible ? "0" : "-100%")});
  transition: transform 1.3s ease-in-out;
`;

export const NavWhite = styled.div<{ visible: boolean }>`
  background-color: #e4edf0;
  width: 95%;
  padding: 20px 10px;
  position: relative;
  transition-delay: 0s;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 100%;
  z-index: 1000;
  height: 100vh;
  transform: translateX(${(props) => (props.visible ? "0" : "-100%")});
  transition: transform 2.3s ease-in-out;
`;

export const List = styled.ul`
  list-style-type: none;
  padding-top: 30px;
  text-align: center;
`;

export const ListItem = styled.li`
  margin: 20px 0;
`;

export const Link = styled.a`
  color: rgb(34, 31, 31);
  font-size: 14px;
  text-decoration: none;
  text-transform: uppercase;
`;

interface IconProps {
  color: string;
  size: string;
}

export const Icon = styled.div<IconProps>`
  font-size: ${(props) => props.size};
  cursor: pointer;
  color: ${({ theme, color }) =>
    theme.colors.principal[color as keyof typeof theme.colors.principal]};
`;
export const NavbarUl = styled.ul``;
