import { useState, useEffect } from "react";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { createTheme, ThemeProvider } from "@mui/material/styles";

export default function ScrollTop() {
  const [isVisible, setVisible] = useState<boolean>(false);

  const theme = createTheme({
    components: {
      MuiSvgIcon: {
        styleOverrides: {
          root: {
            color: "#FFFFFF",
            borderRadius: "24px",
            background: "var(--clr-button)",
            padding: "5px",
            fontSize: 40,
            transition: "transform ease-in-out",
            transitionDuration: "350ms",

            "&:hover": {
              transform: "scale(1.1)",
            },
          },
        },
      },
    },
  });

  const scrollEffect = (): void => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const toggleVisibility = (): void => {
      if (window.pageYOffset > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div className="fixed bottom-[2rem] xs:bottom-[20px] xs:right-[15px] right-[2rem]">
      {isVisible && (
        <div
          onClick={scrollEffect}
          className="cursor-pointer opacity-100 hover:opacity-100"
        >
          <ThemeProvider theme={theme}><ArrowUpwardIcon /></ThemeProvider>
        </div>
      )}
    </div>
  );
}
