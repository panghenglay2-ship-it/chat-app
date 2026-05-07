import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProductedRoute = ({children}) => {
    const {user} = useAuth()
  return user ? children : <Navigate to="/login" />
}

export default ProductedRoute