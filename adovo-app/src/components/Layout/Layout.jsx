import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Header from './Header/Header';
import SideBar from './SideBar/SideBar';
import Footer from './Footer/Footer';
import {
  fetchUserDetail,
  fetchDropdownUser,
} from '../../redux/reducers/auth/userDetailSlice';
import { fetchDropdowndvertiser } from '../../redux/reducers/advertiser/advertiserSlice';
import { fetchDropdowndPublishers } from '../../redux/reducers/publisher/publisherSlice';
import {
  fetchDropdownCampaigns,
  fetchCategories,
  fetchVerticals,
} from '../../redux/reducers/campaign/campaignSlice';
import { fetchDropdownGoals } from '../../redux/reducers/goal/goal-slice';
import ProfileImageUpload from '../Profile/Profile.jsx';

const Layout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUserDetail());
    dispatch(fetchDropdownUser());
    dispatch(fetchDropdowndvertiser());
    dispatch(fetchDropdowndPublishers());
    dispatch(fetchDropdownCampaigns());
    dispatch(fetchCategories());
    dispatch(fetchVerticals());
    dispatch(fetchDropdownGoals());
  }, [dispatch]);

  const profileImageShow = useSelector((state) => state.modal.profileImageShow);

  return (
    <>
      <Header />
      {profileImageShow && <ProfileImageUpload />}
      <SideBar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
