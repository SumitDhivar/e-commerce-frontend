import { useEffect } from "react";
import { Navigate } from "react-router-dom";

const AuthGuard = (props) => {

    // const navigate = useNavigate();
    //hard coded 
    // TODO need to check with read DB from back end
    const isLoggedin = true;

    if(isLoggedin){
        return <>{props.children}</>
    }
    else{
        // useEffect(() => {navigate("/login?message=Please login first",{replace:true});},[])
        return <Navigate to="/login?message=Please login first" replace={true}></Navigate>
    }

    return <></>
   
}

export default AuthGuard