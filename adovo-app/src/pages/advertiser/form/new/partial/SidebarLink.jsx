import React from 'react'
import { NavLink, useParams } from 'react-router-dom';

import SidebarNavigationLink from './SidebarNavigationLink';


const SidebarLink  = () => {
    
    const { id } = useParams();

    return (
        <div className="col-md-3 left-conatainer">
            <div id="sticky-anchor"></div>
            
            <div  className="nav flex-column nav-pills nav-pills-custom sideNavTab">
                {id?
                    <NavLink className="nav-link mb-3 p-3" data-toggle="pill" to={`/advertiser/add/${id}`} role="tab" aria-selected="false">
                        <i className="fa fa-user-circle-o mr-2"></i>
                        <span className="font-weight-bold small text-uppercase">Personal Information</span>
                    </NavLink>
                :
                    <NavLink className="nav-link mb-3 p-3" data-toggle="pill" to="/advertiser/add/" role="tab" aria-selected="false">
                        <i className="fa fa-user-circle-o mr-2"></i>
                        <span className="font-weight-bold small text-uppercase">Personal Information</span>
                    </NavLink>
                }
                <SidebarNavigationLink name="Postback" to="/advertiser/add/postback/"/>
                <SidebarNavigationLink name="Setting" to="/advertiser/add/setting/"/>
            </div>
        </div>
    )
}

export default SidebarLink;
