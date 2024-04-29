import React, {useEffect} from "react";
import { Outlet } from "react-router-dom";
import { useDispatch } from 'react-redux';

import Header from "./Header/Header";
import SideBar from "./SideBar/SideBar";
import Footer from "./Footer/Footer";
import {fetchUserDetail, fetchDropdownUser} from '../../redux/reducers/auth/userDetailSlice';
import { fetchDropdowndvertiser } from "../../redux/reducers/advertiser/advertiserSlice";
import { fetchDropdowndPublishers } from "../../redux/reducers/publisher/publisherSlice";
import { fetchDropdownCampaigns, fetchCategories, fetchVerticals } from "../../redux/reducers/campaign/campaignSlice";
import { fetchDropdownGoals} from "../../redux/reducers/goal/goal-slice";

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

    return (
        <>
            <Header />
            <SideBar />
            <Outlet />
            <Footer />
        </>
    );
}

export default Layout;