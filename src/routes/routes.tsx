import About from "../views/About";
import FormularioPresupuesto from "../views/FormularioPresupuesto";
import PoliticaCookies from "../views/PoliticaCookies";
import Portfolio from "../views/Portflio";
import Service from "../views/Service";

const routesConfig = [
  // {
  // element: <DashboardLayout />,
  // path: "/",
  // children: [
  //   // {
  //   //   index: true,
  //   //   element: <Home />,
  //   // },
  {
    path: "PoliticaCookies",
    element: <PoliticaCookies />,
  },
  {
    path: "FormularioPresupuesto",
    element: <FormularioPresupuesto />,
  },
  {
    path: "portfolio",
    element: <Portfolio />,
  },
  {
    path: "About",
    element: <About />,
  },
  {
    path: "Service",
    element: <Service />,
  },
  //   ],
  // },
];

export { routesConfig };
