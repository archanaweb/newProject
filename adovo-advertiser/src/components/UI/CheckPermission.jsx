import React from 'react';
import { useSelector } from 'react-redux';

const CheckPermission = ({children, permission}) => {
    const userPermissions = useSelector(state => state.userDetail.permissions);
   // const hasPermission = userPermissions.includes(permission);
    const hasPermission = true;
    return (
        <>
            { hasPermission? children : null}   
        </>
    )
}
export default CheckPermission;