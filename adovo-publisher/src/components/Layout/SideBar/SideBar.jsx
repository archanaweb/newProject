import React from "react";
import {useSelector, useDispatch} from "react-redux";
import {Link} from "react-router-dom";

import {
    toggleCampaignDropdownMenu,
    toggleReportDropdownMenu, 
    toggleTransactionsDropdownMenu
} from "../../../redux/reducers/ui/menuToggleSlice";

import {MainSidebar} from "./SideBarStyle";

const SideBar = () => {
    const pushMenuToggled = useSelector(state => state.menuToggle.togglePushMenu);
    const campaignDropdownMenuToggled = useSelector(state => state.menuToggle.toggleCampaignDropdownMenu);
    const reportDropdownMenuoggled = useSelector(state => state.menuToggle.toggleReportDropdownMenu);
    const transactionsDropdownMenuToggled = useSelector(state => state.menuToggle.toggleTransactionsDropdownMenu);
    const dispatch = useDispatch()
    return (
                  
        <MainSidebar className={pushMenuToggled ? "main-sidebar" : "main-sidebar sidebar-collapse"}>

            <section className="sidebar">

                <ul className="sidebar-menu" data-widget="tree">

                    <li className="active">
                        <Link className="nav-link" to="/">
                            <i className="las la-home menuIcon"></i>
                            <span>
                            Dashboard
                            </span>
                        </Link>
                    </li>

                    <hr className="dropdown-divider" />
                   
                    <li className={campaignDropdownMenuToggled ? "treeview menu-open" : "treeview menu-close"}>
                        <Link className="nav-link" to="#" onClick={() => dispatch(toggleCampaignDropdownMenu())}>
                            <i className="lar la-comment-dots menuIcon"></i>
                            <span>Campaigns</span>
                            <span className="pull-right-container">
                                <i className="las la-chevron-right right pull-right fa-angle-left"></i>
                            </span>
                        </Link>
                        <ul className="treeview-menu">
                            <li className="nav-item">
                                <Link className="nav-link" to="/campaign/all">
                                    <span>All Campaigns</span>
                                </Link>
                            </li>   
                            <li className="nav-item">
                                <Link className="nav-link" to="/campaign/approved">
                                <span>Approved</span>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/campaign/requested">
                                <span>Requested</span>
                                </Link>
                            </li>  
                            <li className="nav-item">
                                <Link className="nav-link" to="/campaign/declined">
                                <span>Declined</span>
                                </Link>
                            </li>                        
                        </ul>
                    </li>                   

                    <li className={reportDropdownMenuoggled ? "treeview menu-open" : "treeview menu-close"}>
                        <Link className="nav-link" to="#" onClick={() => dispatch(toggleReportDropdownMenu())}>
                            <i className="las la-chart-pie menuIcon"></i>
                            <span>
                                Reports
                            </span>
                            <span className="pull-right-container">
                                <i className="las la-chevron-right right pull-right fa-angle-left"></i>
                            </span>
                        </Link>
                        <ul className="treeview-menu">
                            <li className="nav-item">
                                <Link className="nav-link" to="report/campaign">
                                    <span>Campaign</span>
                                </Link>
                            </li>                            
                            <li className="nav-item">
                                <Link className="nav-link" to="report/monthly">
                                    <span>Monthly</span>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="report/daily">
                                    <span>Daily</span>
                                </Link>
                            </li>                            
                        </ul>
                    </li>
                   
                    <li className={transactionsDropdownMenuToggled ? "treeview menu-open" : "treeview menu-close"}>
                        <Link className="nav-link" to="#" onClick={() => dispatch(toggleTransactionsDropdownMenu())}>
                            <i className="lar la-chart-bar menuIcon"></i>
                            <span>
                                Transations
                            </span>
                            <span className="pull-right-container">
                                <i className="las la-chevron-right right pull-right fa-angle-left"></i>
                            </span>
                        </Link>
                        <ul className="treeview-menu">                            
                            <li className="nav-item">                                
                                <Link to="transactions/conversions" className="nav-link">
                                    <span>Conversions</span>
                                </Link>
                            </li>                            
                            <li className="nav-item">
                                <Link to="transactions/click" className="nav-link">
                                    <span>Clicks</span>
                                </Link>
                            </li>
                        </ul> 
                    </li>

                    <hr className="dropdown-divider" />
                   
                    <li className="treeview">
                        <Link className="nav-link" to="#">
                            <i className="las la-wallet menuIcon"></i>
                            <span>
                                Validation
                            </span>
                        </Link>
                    </li>
                    
                    <li className="treeview">
                        <Link className="nav-link" to="#">
                            <i className="lar la-clone menuIcon"></i>
                            <span>
                                Settings
                            </span>
                        </Link>
                    </li>  

                    <hr className="dropdown-divider" />           
                                       
                    <li className="treeview">
                        <a className="nav-link" href="#">
                            <i className="las la-bullhorn menuIcon"></i>
                            <span>
                                Billing
                            </span>
                        </a>
                    </li>

                    <hr className="dropdown-divider" />
                    <div className="sidebar-heading">YOUR MANAGER</div>     

                    <div className="manager-card">
                        <p>
                            <a href="#">
                            <img className="rounded header-profile-user" src="/img/avatar.jpg" alt="" />
                            </a>
                        </p>
                        <p>     
                            <a href="#">Nancy
                                ravera
                            </a>
                        </p>                                                
                        <p>     
                            <a href="mailto:Nancy@krixty.com">
                                <i className="icofont-envelope"></i> Nancy@krixty.com
                            </a>
                        </p>        
                    </div>

                </ul>

            </section>

        </MainSidebar>

    );
}

export default SideBar; 