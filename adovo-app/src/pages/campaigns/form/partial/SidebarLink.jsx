import React from 'react'

import { NavLink, useParams } from 'react-router-dom';

import SidebarNavigationLink from './SidebarNavigationLink';

function SidebarLink() {
    
    const { id } = useParams();

    return (        
            
        <div  className="nav flex-column nav-pills nav-pills-custom sideNavTab">
            {id?
                <NavLink className="nav-link mb-3 p-3" to={`/campaign/add/${id}/`}>
                    <i className="fa fa-user-circle-o mr-2"></i>
                    <span className="font-weight-bold small text-uppercase">Basic Detail</span>
                </NavLink>
            :
                <NavLink className="nav-link mb-3 p-3 active" to="/campaign/add/">
                    <i className="fa fa-user-circle-o mr-2"></i>
                    <span className="font-weight-bold small text-uppercase">Basic Detail</span>
                </NavLink>
            }
            <SidebarNavigationLink name="Tracking" to="/campaign/add/tracking"/>
            <SidebarNavigationLink name="Revenue and Payout" to="/campaign/add/revenue-payout"/>
            {/* <SidebarNavigationLink name="Landing Pages" to="/campaign/add/landing-page"/> */}
            {/* <SidebarNavigationLink name="Targetting" to="/campaign/add/targetting"/>            */}
            {/* <SidebarNavigationLink name="Caps" to="/campaign/add/setting"/> */}
            {/* <SidebarNavigationLink name="Creative" to="/campaign/add/setting"/> */}
            {/* <SidebarNavigationLink name="Declined Tools" to="/campaign/add/setting"/> */}

        </div>
        
    )
}

export default SidebarLink
