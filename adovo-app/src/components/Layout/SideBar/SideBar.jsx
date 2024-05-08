import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';

import {
  toggleCampaignDropdownMenu,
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
