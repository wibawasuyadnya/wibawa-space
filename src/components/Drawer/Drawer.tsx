import * as React from "react";
import { ReactNode } from "react";
import { Link } from "react-scroll";
import styled from "styled-components";
import useMediaQuery from "@mui/material/useMediaQuery";

interface DrawerStyledProps {
  open: boolean;
}

const DrawerAction = styled('button').withConfig({
  shouldForwardProp: (prop: string) => prop !== 'open',
})<DrawerStyledProps>(({ open }) => ({
  position: 'fixed',
  top: '5%',
  left: '2rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-around',
  width: '2rem',
  height: '2rem',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  zIndex: '15',

  '&:focus': {
    outline: 'none',
  },

  'div': {
    width: '2rem',
    height: '0.25rem',
    borderRadius: '10px',
    transition: 'all 0.3s linear',
    position: 'relative',
    transformOrigin: '1px',
    background: 'var(--clr-navigation-text)',
    '&:first-child': {
      transform: open ? "rotate(45deg)" : "rotate(0)",
    },
    '&:nth-child(2)': {
      opacity: open ? "0" : "1",
      transform: open ? "translateX(20px)" : "translateX(0)",
    },
    '&:nth-child(3)': {
      transform: open ? "rotate(-45deg)" : "rotate(0)",
    },
  },

  '@media (max-width: 600px)': {
    position: 'absolute',
    top: '4%',
    left: '1.5rem',
  },
}));

interface DrawerButtonProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const DrawerButton = ({ open, setOpen }: DrawerButtonProps) => {
  return (
    <>
      <DrawerAction open={open} onClick={() => setOpen(!open)}>
        <div></div>
        <div></div>
        <div></div>
      </DrawerAction>
    </>
  );
};

export const Drawer = styled('nav').withConfig({
  shouldForwardProp: (prop: string) => prop !== 'open',
})<DrawerStyledProps>(({ open }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  background: 'var(--clr-sidebar)',
  height: '100vh',
  width: '270px',
  padding: '2rem',
  position: 'fixed',
  top: 0,
  left: 0,
  transition: 'transform 0.35s ease-in-out',
  transform: open ? "translateX(0)" : "translateX(-100%)",
  zIndex: '10',
  boxShadow: '0 0 10px 1px rgba(0, 0, 0, 0.18)',

  '@media (max-width: 600px)': {
    width: '100%',
    height: '100%',
  },
}));

interface DrawerLayoutProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  show_DefaultDrawerLayout?: string;
  show_ErrorDrawerLayout?: string;
  show_BlogDrawerLayout?: string;
  children?: ReactNode;
}

export const DrawerLayout = ({
  open,
  setOpen,
  show_DefaultDrawerLayout,
  show_ErrorDrawerLayout,
  show_BlogDrawerLayout,
  children,
}: DrawerLayoutProps) => {
  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <>
      {show_DefaultDrawerLayout && (
        <>
          {isMobile ? (
            <Drawer open={open}>
              <Link
                to="section1"
                spy={true}
                onClick={() => setOpen(!open)}
                smooth={true}
                duration={500}
                className="cursor-pointer text-2xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-3"
              >
                About
              </Link>
              <Link
                to="section2"
                spy={true}
                onClick={() => setOpen(!open)}
                smooth={true}
                duration={500}
                className="cursor-pointer text-2xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-3"
              >
                Project
              </Link>
              <Link
                to="section3"
                spy={true}
                onClick={() => setOpen(!open)}
                smooth={true}
                duration={500}
                className="cursor-pointer text-2xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-3"
              >
                Blog
              </Link>
              <Link
                to="section4"
                spy={true}
                onClick={() => setOpen(!open)}
                smooth={true}
                duration={500}
                className="cursor-pointer text-2xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-3"
              >
                Tech
              </Link>
              <Link
                to="section5"
                spy={true}
                onClick={() => setOpen(!open)}
                smooth={true}
                duration={500}
                className="cursor-pointer text-2xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-3"
              >
                Contact
              </Link>
            </Drawer>
          ) : (
            <Drawer open={open}>
              <Link
                to="section1"
                spy={true}
                smooth={true}
                duration={500}
                className="cursor-pointer text-3xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-4"
              >
                About
              </Link>
              <Link
                to="section2"
                spy={true}
                smooth={true}
                duration={500}
                className="cursor-pointer text-3xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-4"
              >
                Project
              </Link>
              <Link
                to="section3"
                spy={true}
                smooth={true}
                duration={500}
                className="cursor-pointer text-3xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-4"
              >
                Blog
              </Link>
              <Link
                to="section4"
                spy={true}
                smooth={true}
                duration={500}
                className="cursor-pointer text-3xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-4"
              >
                Tech
              </Link>
              <Link
                to="section5"
                spy={true}
                smooth={true}
                duration={500}
                className="cursor-pointer text-3xl text-[color:var(--clr-navigation-text)] transition-transform duration-200 ease-in-out hover:scale-110 font-bold tracking-wider flex align-center justify-center my-4"
              >
                Contact
              </Link>
            </Drawer>
          )}
        </>
      )}
      {show_ErrorDrawerLayout && (
        <>
          <Drawer open={open}>{children}</Drawer>
        </>
      )}
      {show_BlogDrawerLayout && (
        <>
          <Drawer open={open}>{children}</Drawer>
        </>
      )}
    </>
  );
};
