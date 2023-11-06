import { BrowserRouter, Route, Routes } from "react-router-dom";
import PoliticaCookies from "./views/PoliticaCookies";
import Home from "./views/Home";
import Layout from "./components/Layout";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "./config/theme";
import NavHeader from "./components/NavHeader";
import ContactUs from "./components/Arcontacus";
import FormularioPresupuesto from "./views/FormularioPresupuesto";

export default function App() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <NavHeader />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="PoliticaDeCookies" element={<PoliticaCookies />} />
            <Route
              path="/FormularioPresupuesto"
              element={<FormularioPresupuesto />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
      <ContactUs />
    </ThemeProvider>
  );
}
