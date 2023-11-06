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
  color: ${({ theme, scrolled }) =>
    scrolled ? "red" : theme.colors.principal.codetofit};

  @media (max-width: 768px) {
    display: block;
  }
  @media (max-width: 360px) {
    padding: 0 1rem;
  }
`;
// interface NavbarWrapperProps {
//   scrolled: boolean;

export const NavbarWrapper = styled.nav``;

export const NavbarHeader = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row-reverse;
  }

  .navbar-toggler {
    cursor: pointer;
    border: none;
    display: none;
    outline: none;

    @media (max-width: 768px) {
      display: block;
    }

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
          scrolled ? theme.colors.principal.pure : theme.colors.principal.bold};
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
