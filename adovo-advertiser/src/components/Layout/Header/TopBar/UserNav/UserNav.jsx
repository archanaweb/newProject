import React from "react";
import {useSelector, useDispatch} from "react-redux";
import { toggleUserProfileDropdownMenu } from "../../../../../redux/reducers/ui/menuToggleSlice";
import { logout } from "../../../../../redux/reducers/auth/loginSlice";

const UserNav = () => { 

    const UserProfileToggled = useSelector(state => state.menuToggle.toggleUserProfileDropdownMenu);  
    const publisher = useSelector(state => state.advertiser.detail);
    const dispatch = useDispatch(); 
    
    return (
        <ul className="usernav">  

            <li className="nav-item">
                <button className="nav-link d-flex">
                    <img className="rounded header-profile-user" src="/img/avatar.jpg" alt="" />
                    <div className="caption align-self-center">
                    <h6 className="mb-0 line-height">{publisher.companyName}</h6>
                    <p className="mb-0">Advertiser</p>
                    </div>
                </button> 
                <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                    <a href="#" className="dropdown-item">
                    <i className="las la-user mr-2"></i> Profile
                    </a>         
                    <a href="#" className="dropdown-item">
                    <i className="las la-cog mr-2"></i> Settings
                    </a>                     
                    <button className="dropdown-item">
                        <i className="las la-sign-out-alt mr-2"></i> Logout
                    </button>                    
                </div>
            </li>     

        </ul>
    )   
}

export default UserNav;




