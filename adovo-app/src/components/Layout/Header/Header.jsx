import React from "react";

import NotificationBar from "./NotificationBar/NotificationBar";
import TopBar from "./TopBar/TopBar";
import {HeaderTop} from "./HeaderStyle";
import { Toaster } from 'react-hot-toast';
import TrakleadLoader from "../../UI/Loader";
const Header = () => {
    return (
        <HeaderTop>
            <Toaster />
            {/* <NotificationBar /> */}
            <TopBar />            
        </HeaderTop>
    );
}

export default Header;