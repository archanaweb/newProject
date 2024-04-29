import React from 'react'
import { NavLink } from 'react-router-dom';

function SidebarLink() {
    return (
        <div className="col-md-3 left-conatainer">
            <div id="sticky-anchor"></div>
            
            <div  className="nav flex-column nav-pills nav-pills-custom sideNavTab">                
                <NavLink className="nav-link mb-3 p-3" to="">
                    <i className="fa fa-user-circle-o mr-2"></i>
                    <span className="font-weight-bold small text-uppercase">Personal Information</span>
                </NavLink>
            </div>
        </div>
    )
}

export default SidebarLink
