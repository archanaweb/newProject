import React from "react";

const AlertNotification = () => {    
    return (
        <ul className="navbar-nav ml-auto">          
            <li className="nav-item navIcon">
                <a className="nav-link ntop" href="#">
                    <i className="las la-envelope mx-0"></i>
                    <span className="count"></span>
                </a>
            </li>
            <li className="nav-item dropdown navIcon">
                <a className="nav-link ntop" data-toggle="dropdown" href="#">
                    <i className="las la-bell mx-0"></i>
                    <span className="count"></span>
                </a>
                <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                    <a href="#" className="dropdown-item">
                    <i className="ti-user mr-2"></i> Profile
                    </a>          
                    <a href="#" className="dropdown-item">
                    <i className="ti-settings menu-icon mr-2"></i> Settings
                    </a>          
                    <a href="#" className="dropdown-item">
                    <i className="ti-power-off mr-2"></i> Logout
                    </a>          
                </div>
            </li>         
        </ul>
    )   
}

export default AlertNotification;


