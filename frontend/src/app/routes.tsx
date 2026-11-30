import { createBrowserRouter } from "react-router";
import { RootLayout } from "./shared/layout/RootLayout";
import { Dashboard } from "./features/dashboard/Dashboard";
import { AulaDetalle } from "./features/aulas/AulaDetalle";
import { Alertas } from "./features/alertas/Alertas";
import { Reportes } from "./features/reportes/Reportes";
import { Horarios } from "./features/horarios/Horarios";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "aula/:aulaId", Component: AulaDetalle },
      { path: "alertas", Component: Alertas },
      { path: "reportes", Component: Reportes },
      { path: "horarios", Component: Horarios },
    ],
  },
]);
