import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ children }) => {
    const { isAuthenticated, isCheckingAuth } = useSelector((state) => state.auth);

    if (isCheckingAuth) {
        return <div className="text-center py-10">Checking authentication...</div>; // or a loading spinner
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoutes;