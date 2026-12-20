import { createBrowserRouter, createHashRouter } from "react-router-dom";
import App from "../App.jsx";
import DashboardHome from "../pages/dashboardHome/dashboardHome.jsx";
import Transactions from "../pages/transactions/transactions.jsx";
import Tags from "../pages/tags/tags.jsx";

const ROUTE_CONFIG = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "transactions", element: <Transactions /> },
      { path: "tags", element: <Tags /> },
    ],
  },
];

const useHashRouter = import.meta.env.VITE_DEMO_MODE === "true";
const router = useHashRouter
  ? createHashRouter(ROUTE_CONFIG)
  : createBrowserRouter(ROUTE_CONFIG);

export default router;
