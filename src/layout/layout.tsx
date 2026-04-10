import React, { useContext, ReactNode } from "react";
import { ThemeContext } from "@/context/theme";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const [{ themeName }] = useContext(ThemeContext);
  return (
    <div className={`${themeName} app`}>
      {children}
    </div>
  );
};
