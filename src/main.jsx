import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Login from "./admin/pages/Login.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./admin/pages/Dashboard.jsx";
import AuthProvider from "./AuthContext.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { Toaster } from "react-hot-toast";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
    },
    {
        path: "/admin",
        element: (
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin/login",
        element: <Login />,
    },
]);

createRoot(document.getElementById("root")).render(
    <AuthProvider>
        <Toaster/>
        <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
);
