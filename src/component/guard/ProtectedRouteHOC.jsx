import { Navigate } from "react-router-dom";

const ProtectedRouteHOC = (WrapperComponent) => {
    const isLoggedin =true;
    if(isLoggedin){
        return <WrapperComponent></WrapperComponent>
    }
    else{
        return <Navigate to="/login?message=Please login first" replace={true}></Navigate>
    }
}

export default ProtectedRouteHOC;