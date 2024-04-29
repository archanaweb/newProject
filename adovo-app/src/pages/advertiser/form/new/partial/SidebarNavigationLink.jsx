import React from 'react';
import { NavLink, useParams } from 'react-router-dom';

const SidebarNavigationLink = ({to, name}) => {
    const { id } = useParams();
    return (
        <>  
            {id ? 
                <NavLink className="nav-link mb-3 p-3" data-toggle="pill" to={to+id} role="tab" aria-selected="false">
                    <i className="fa fa-user-circle-o mr-2"></i>
                    <span className="font-weight-bold small text-uppercase">{name}</span>
                </NavLink>
                :
                <a className="nav-link mb-3 p-3" data-toggle="pill" role="tab" aria-selected="false">
                    <i className="fa fa-user-circle-o mr-2"></i>
                    <span className="font-weight-bold small text-uppercase">{name}</span>
                </a>
            }       
        </>
    )
}

export default SidebarNavigationLink
