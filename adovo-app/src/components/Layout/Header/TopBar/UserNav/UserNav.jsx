import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleUserProfileDropdownMenu } from '../../../../../redux/reducers/ui/menuToggleSlice';
import { logout } from '../../../../../redux/reducers/auth/loginSlice';

import { openProfileImage } from '../../../../../redux/reducers/ui/modalSlice.js';

const UserNav = () => {
  const UserProfileToggled = useSelector(
    (state) => state.menuToggle.toggleUserProfileDropdownMenu
  );
  const dispatch = useDispatch();

  return (
    <ul className="usernav">
      <li className="nav-item">
        <button
          className="nav-link d-flex"
          onClick={() => dispatch(toggleUserProfileDropdownMenu())}
        >
          <img
            className="rounded header-profile-user"
            src="/img/avatar.jpg"
            alt=""
          />
          <div className="caption align-self-center">
            <h6 className="mb-0 line-height">Mohit Giri</h6>
            <p className="mb-0">Admin</p>
          </div>
        </button>
        <div
          className={
            UserProfileToggled
              ? 'dropdown-menu dropdown-menu-lg dropdown-menu-right show'
              : 'dropdown-menu dropdown-menu-lg dropdown-menu-right'
          }
        >
          <a
            href="#"
            className="dropdown-item"
            onClick={() => dispatch(openProfileImage())}
          >
            <i className="las la-user mr-2"></i> Profile
          </a>
          <a href="#" className="dropdown-item">
            <i className="las la-cog mr-2"></i> Settings
          </a>
          <button className="dropdown-item" onClick={() => dispatch(logout())}>
            <i className="las la-sign-out-alt mr-2"></i> Logout
          </button>
        </div>
      </li>
    </ul>
  );
};

export default UserNav;
