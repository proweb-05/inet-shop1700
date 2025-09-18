import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router"
import { Paths } from "../routes/path";
import { useCurrentUser } from "../services/user";
import { userStore } from "../store/userStore";

const PrivateRoute = () => {
  const {setUser} = userStore()
    const navigate = useNavigate()
    const access = localStorage.getItem('access_token');
    const {data} = useCurrentUser();
    console.log(data);
    useEffect(()=>{
        if (!access) {
            navigate(Paths.login)
        }
    }, [access])
    useEffect(()=>{
      setUser(data)
    }, [data])
  return (
    <Outlet/>
  )
}

export default PrivateRoute