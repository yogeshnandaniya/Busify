import { Outlet, useNavigate} from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function ProtectedRoutes()
{
    const token=window.localStorage.getItem('token')
    const navigate=useNavigate();
    if(token==='usertoken')
    {
    return(
        <>
            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
    }
    else{
        navigate("/login")
    }
}

export default ProtectedRoutes