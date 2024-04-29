import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {Navigate, Outlet, useSearchParams, useNavigate} from 'react-router-dom';
import { 
    removeJwtTokenFromLocalStorage,
    setJwtTokenToLocalStorage 
} from '../../services/localStorage';

export const PrivateRoute = () => {
    const authenticated = useSelector(state => state.login.authenticated);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    useEffect(() => {
        const token = searchParams.get("token");
        if(token) {
            console.log(token)
            removeJwtTokenFromLocalStorage();
            setJwtTokenToLocalStorage(token);
            setTimeout(() => {
                navigate("/");
            }, 100);
            
        } else if(!authenticated) {
            return <Navigate to={{ pathname: '/login' }}/>
        }
    }, [searchParams, authenticated, navigate]);
    
    return <Outlet  />
}
export default PrivateRoute;
