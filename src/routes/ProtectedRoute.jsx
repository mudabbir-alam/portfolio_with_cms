import { useContext } from "react";
import { AuthContext } from "../AuthContext";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <>
            <h1>Loading...</h1>
            </>
        )
    }
    return (
        
        <>
            {user ? children : <Navigate to="/admin/login" />}
        </>
    );
}

export default ProtectedRoute;
