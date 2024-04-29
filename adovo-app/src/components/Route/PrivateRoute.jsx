import React from 'react';
import {useSelector} from 'react-redux';
import {Navigate, Outlet} from 'react-router-dom';

export const PrivateRoute = () => {
    const authenticated = useSelector(state => state.login.authenticated);
    if(!authenticated) {
        return <Navigate to={{ pathname: '/login' }}/>
    }
    return <Outlet  />
}
export default PrivateRoute;
