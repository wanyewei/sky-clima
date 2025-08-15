import { render } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import SideMenus from "./components/layout/SideMenus";
import { theme } from "./props/Theme";

test("renders side menus", () => {
  const { container } = render(
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <SideMenus />
      </ThemeProvider>
    </BrowserRouter>
  );
  expect(container.querySelectorAll("svg").length).toBeGreaterThan(0);
});
