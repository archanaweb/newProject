import React, {useEffect} from "react";
import { Outlet } from "react-router-dom";
import { useDispatch } from 'react-redux';

import Header from "./Header/Header";
import SideBar from "./SideBar/SideBar";
import Footer from "./Footer/Footer";
import { fetchAdvertiser } from "../../redux/reducers/advertiser/advertiserSlice";
import { 
    fetchCampaignDropdown,
    fetchAdvertiserDropdown,
    fetchManagerDropdown
 } from "../../redux/reducers/dropdown/dropdownSlice";

const Layout = () => {

    const dispatch = useDispatch();
  
    useEffect(() => {
        dispatch(fetchAdvertiser());
        dispatch(fetchCampaignDropdown());
        dispatch(fetchAdvertiserDropdown());
        dispatch(fetchManagerDropdown());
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