import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';

import {
  toggleCampaignDropdownMenu,
  togglePushMenu,
  toggleReportDropdownMenu,
  toggleTransactionsDropdownMenu,
} from '../../../redux/reducers/ui/menuToggleSlice';
import CheckPermission from '../../UI/CheckPermission';
import { MainSidebar } from './SideBarStyle';
import {
  VIEW_PUBLISHER,
  VIEW_ADVERTISER,
  VIEW_USER,
  VIEW_ROLE,
  VIEW_CAMPAIGN,
  VIEW_CLICKS,
  VIEW_CONVERSIONS,
  VIEW_PUBLISHER_POSTBACK_LOG,
  VIEW_ADVERTISER_SENT_LOG,
} from '../../../constants/permission';

const SideBar = () => {
  const pushMenuToggled = useSelector(
    (state) => state.menuToggle.togglePushMenu
  );
  const campaignDropdownMenuToggled = useSelector(
    (state) => state.menuToggle.toggleCampaignDropdownMenu
  );
  const reportDropdownMenuoggled = useSelector(
    (state) => state.menuToggle.toggleReportDropdownMenu
  );
  const transactionsDropdownMenuToggled = useSelector(
    (state) => state.menuToggle.toggleTransactionsDropdownMenu
  );
  const dispatch = useDispatch();
  return (
    <MainSidebar
      className={
        pushMenuToggled
          ? 'bg-white main-sidebar'
          : 'bg-white main-sidebar sidebar-collapse'
      }
    >
      <div className='sidebar-top'>
        <ul>
        <li className="nav-item align-self-center">
                <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg">
                    <title>tracklead</title>
                    <path
                        d="M737.46142,525.36795h4.08189v14.22928h7.115v3.43564H737.46142Zm25.37008,11.02268v1.20248h-8.81575a3.14943,3.14943,0,0,0,.96378,2.23316,3.31138,3.31138,0,0,0,2.29606.74439,8.19242,8.19242,0,0,0,2.4378-.40082,10.93872,10.93872,0,0,0,2.57953-1.20248v3.26386a13.97971,13.97971,0,0,1-2.69292.85891,12.051,12.051,0,0,1-2.66456.28631,6.63279,6.63279,0,0,1-4.989-1.80371,8.29821,8.29821,0,0,1-.02835-10.24967,6.26519,6.26519,0,0,1,4.79055-1.861,5.70993,5.70993,0,0,1,4.47874,1.8896,7.32563,7.32563,0,0,1,1.6441,5.03894Zm-3.85512-1.43151a2.92979,2.92979,0,0,0-.652-1.94687,2.01954,2.01954,0,0,0-1.64409-.71576,2.38046,2.38046,0,0,0-1.75749.68713,3.359,3.359,0,0,0-.87874,1.9755Zm12.0189,2.11864a2.84126,2.84126,0,0,0-1.78583.45809,1.53857,1.53857,0,0,0-.59527,1.317,1.64643,1.64643,0,0,0,.48189,1.25974,1.84444,1.84444,0,0,0,1.33228.45808,2.341,2.341,0,0,0,1.81418-.85891,3.21182,3.21182,0,0,0,.70865-2.14727v-.48672Zm5.78268-1.6033v7.55841h-3.82678V541.086a5.24757,5.24757,0,0,1-1.70078,1.74645,4.51341,4.51341,0,0,1-2.32441.544,4.01573,4.01573,0,0,1-2.97638-1.17385,4.40172,4.40172,0,0,1-1.13386-3.1207,4.05842,4.05842,0,0,1,1.41732-3.43565,7.5869,7.5869,0,0,1,4.50709-1.08795h2.211v-.34356a1.61147,1.61147,0,0,0-.70865-1.46015,4.0093,4.0093,0,0,0-2.18268-.45809,9.32117,9.32117,0,0,0-2.26772.25768,6.95344,6.95344,0,0,0-1.95591.83028v-3.23523a19.50556,19.50556,0,0,1,2.4378-.51535,17.85274,17.85274,0,0,1,2.46614-.17178c2.126,0,3.65669.48672,4.59213,1.43152.96378.9448,1.44567,2.46221,1.44567,4.58085Zm11.537-3.75057v-7.10033h3.79842v18.40931H788.315v-1.91823a5.18425,5.18425,0,0,1-1.72914,1.71782,4.37608,4.37608,0,0,1-5.75433-1.40289,8.30772,8.30772,0,0,1-1.41732-5.01031,8.42836,8.42836,0,0,1,1.41732-5.01031,4.26465,4.26465,0,0,1,3.57166-1.94686,4.48858,4.48858,0,0,1,2.18267.544,5.79,5.79,0,0,1,1.72914,1.71782Zm-2.49449,8.5891a2.08481,2.08481,0,0,0,1.84252-1.00206,5.37682,5.37682,0,0,0,.652-2.89167,5.4459,5.4459,0,0,0-.652-2.89166,2.2305,2.2305,0,0,0-3.68505,0,5.46456,5.46456,0,0,0-.62361,2.89166,5.39707,5.39707,0,0,0,.62361,2.89167,2.08483,2.08483,0,0,0,1.84253,1.00206Z"
                        transform="translate(-683.91495 -524.62356)" style={{fill: '#00b58e'}}/>
                    <path
                        d="M683.915,525.36795h14.51339v3.43564h-5.21575v14.22928h-4.05354V528.80359H683.915Zm22.59213,8.0165a5.31668,5.31668,0,0,0-.99212-.3722,3.91247,3.91247,0,0,0-.99213-.11452,2.63856,2.63856,0,0,0-2.23937,1.03069,4.91065,4.91065,0,0,0-.7937,3.00619v6.09826h-3.77008V529.777h3.77008v2.20454a5.1078,5.1078,0,0,1,1.67244-1.91823,4.12832,4.12832,0,0,1,2.26772-.60124,2.2692,2.2692,0,0,1,.42519.02863,3.43032,3.43032,0,0,1,.62362.08589Zm7.17166,3.69331a2.84126,2.84126,0,0,0-1.78583.45809,1.53858,1.53858,0,0,0-.59528,1.317,1.64647,1.64647,0,0,0,.48189,1.25974,1.80023,1.80023,0,0,0,1.33229.45808,2.24541,2.24541,0,0,0,1.78582-.85891,3.22952,3.22952,0,0,0,.737-2.14727v-.48672Zm5.75433-1.6033v7.55841h-3.79843V541.086a5.05389,5.05389,0,0,1-1.72913,1.74645,4.40614,4.40614,0,0,1-2.29606.544,4.01573,4.01573,0,0,1-2.97638-1.17385,4.4219,4.4219,0,0,1-1.16221-3.1207,3.99682,3.99682,0,0,1,1.44567-3.43565,7.42947,7.42947,0,0,1,4.47874-1.08795h2.23937v-.34356a1.61145,1.61145,0,0,0-.70866-1.46015,4.12007,4.12007,0,0,0-2.211-.45809,9.24994,9.24994,0,0,0-2.23937.25768,6.62038,6.62038,0,0,0-1.95591.83028v-3.23523a17.57387,17.57387,0,0,1,2.4378-.51535,17.75489,17.75489,0,0,1,2.43779-.17178c2.126,0,3.685.48672,4.62047,1.43152.96378.9448,1.41733,2.46221,1.41733,4.58085Zm3.515-10.8509h3.77008v10.02062l4.337-4.86716h4.39371l-5.75434,6.09827,6.20788,7.15758h-4.59213l-4.59212-5.52565v5.52565H722.948Z"
                        transform="translate(-683.91495 -524.62356)" style={{fill: '#333'}}/>
                    <path d="M743.04567,525.25343v9.59116c0,.08589,6.12284-9.67705,17.14961-9.992Z"
                            transform="translate(-683.91495 -524.62356)" style={{fill: '#333', fillRule: 'evenodd'}}/>
                </svg>
            </li>
            <li className="nav-item mr-4">
                <button className="sidebar-toggle" onClick={() => dispatch(togglePushMenu())} data-toggle="push-menu" role="button">
                    <i className="las la-bars"></i>
                </button>
            </li>  
        </ul>
      </div>
      <section className="sidebar">
        <ul className="sidebar-menu" data-widget="tree">
          <li className="treeview">
            <NavLink className="nav-link" to="/">
              <i className="las la-home menuIcon"></i>
              <span>Dashboard</span>
            </NavLink>
          </li>

          <hr className="dropdown-divider" />
          <CheckPermission permission={VIEW_CAMPAIGN}>
            <li
              className={
                campaignDropdownMenuToggled ? 'treeview menu-open' : 'treeview'
              }
            >
              <NavLink
                className="nav-link"
                to="/"
                onClick={() => dispatch(toggleCampaignDropdownMenu())}
              >
                <i className="lar la-comment-dots menuIcon"></i>
                <span>Campaigns</span>
                <span className="pull-right-container">
                  <i className="las la-angle-right"></i>
                </span>
              </NavLink>
              <ul className="treeview-menu">
                <li className="nav-item">
                  <Link className="nav-link" to="/campaigns/manage">
                    <span>Manage</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/campaigns/request">
                    <span>Request</span>
                  </Link>
                </li>
              </ul>
            </li>
          </CheckPermission>
          <CheckPermission permission={VIEW_PUBLISHER}>
            <li className="treeview">
              <NavLink className="nav-link" to="/publishers">
                <i className="las la-user-friends menuIcon"></i>
                <span>Publishers</span>
              </NavLink>
            </li>
          </CheckPermission>
          <CheckPermission permission={VIEW_ADVERTISER}>
            <li className="treeview">
              <NavLink className="nav-link" to="/advertisers">
                <i className="las la-user-tie menuIcon"></i>
                <span>Advertisers</span>
              </NavLink>
            </li>
          </CheckPermission>

          <li
            className={
              reportDropdownMenuoggled ? 'treeview menu-open' : 'treeview'
            }
          >
            <NavLink
              className="nav-link"
              to="/"
              onClick={() => dispatch(toggleReportDropdownMenu())}
            >
              <i className="las la-chart-pie menuIcon"></i>
              <span>Reports</span>
              <span className="pull-right-container">
                <i className="las la-angle-right"></i>
              </span>
            </NavLink>
            <ul className="treeview-menu">
              <li className="nav-item">
                <Link className="nav-link" to="report/campaign">
                  <span>Campaign</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="report/publisher">
                  <span>Publishers</span>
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
              <li className="nav-item">
                <Link href="#" className="nav-link">
                  <span>Goal</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#" className="nav-link">
                  <span>Device Type</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#" className="nav-link">
                  <span>Device OS</span>
                </Link>
              </li>
            </ul>
          </li>
          <CheckPermission permission={VIEW_CLICKS}>
            <li
              className={
                transactionsDropdownMenuToggled
                  ? 'treeview menu-open'
                  : 'treeview'
              }
            >
              <NavLink
                className="nav-link"
                to="/"
                onClick={() => dispatch(toggleTransactionsDropdownMenu())}
              >
                <i className="lar la-chart-bar menuIcon"></i>
                <span>Transactions</span>
                <span className="pull-right-container">
                  <i className="las la-angle-right"></i>
                </span>
              </NavLink>
              <ul className="treeview-menu">
                <CheckPermission permission={VIEW_CLICKS}>
                  <li className="nav-item">
                    <Link to="transactions/clicks" className="nav-link">
                      <span>Clicks</span>
                    </Link>
                  </li>
                </CheckPermission>
                <CheckPermission permission={VIEW_CONVERSIONS}>
                  <li className="nav-item">
                    <Link to="transactions/conversions" className="nav-link">
                      <span>Conversions</span>
                    </Link>
                  </li>
                </CheckPermission>
                <CheckPermission permission={VIEW_ADVERTISER_SENT_LOG}>
                  <li className="nav-item">
                    <Link
                      to="transactions/advertiser-sent-logs"
                      className="nav-link"
                    >
                      <span>Advertiser Sent Logs</span>
                    </Link>
                  </li>
                </CheckPermission>
                <CheckPermission permission={VIEW_PUBLISHER_POSTBACK_LOG}>
                  <li className="nav-item">
                    <Link
                      to="transactions/publisher-postback-logs"
                      className="nav-link"
                    >
                      <span>Publisher Postback Logs</span>
                    </Link>
                  </li>
                </CheckPermission>
              </ul>
            </li>
          </CheckPermission>
          <li className="treeview">
            <NavLink className="nav-link" to="/">
              <i className="las la-wallet menuIcon"></i>
              <span>Finance</span>
            </NavLink>
          </li>
          <CheckPermission permission={VIEW_USER}>
            <li className="treeview">
              <NavLink className="nav-link" to="/managers">
                <i className="lar la-clone menuIcon"></i>
                <span>Managers</span>
              </NavLink>
            </li>
          </CheckPermission>

          <CheckPermission permission={VIEW_ROLE}>
            <li className="treeview">
              <NavLink className="nav-link" to="/roles">
                <i className="lar la-clone menuIcon"></i>
                <span>Roles</span>
              </NavLink>
            </li>
          </CheckPermission>

          <li className="treeview">
            <a className="nav-link" href="#">
              <i className="las la-bullhorn menuIcon"></i>
              <span>Automation</span>
            </a>
          </li>

          <li className="treeview">
            <NavLink className="nav-link" to="/goal/list">
              <i className="lar la-clone menuIcon"></i>
              <span>Global Goal</span>
            </NavLink>
          </li>

          <li className="treeview">
            <NavLink className="nav-link" href="/">
              <i className="las la-cog menuIcon"></i>
              <span>Settings</span>
            </NavLink>
          </li>

          <li className="treeview">
            <NavLink className="nav-link" href="/">
              <i className="las la-credit-card menuIcon"></i>
              <span>Billing</span>
            </NavLink>
          </li>
        </ul>
      </section>
    </MainSidebar>
  );
};

export default SideBar;
