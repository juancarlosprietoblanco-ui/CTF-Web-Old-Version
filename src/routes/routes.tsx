import FormularioPresupuesto from "../views/FormularioPresupuesto";
import PoliticaCookies from "../views/PoliticaCookies";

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
  //   ],
  // },
];

export { routesConfig };
