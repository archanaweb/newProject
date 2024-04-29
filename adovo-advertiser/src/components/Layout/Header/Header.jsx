import React from "react";

import TopBar from "./TopBar/TopBar";
import {HeaderTop} from "./HeaderStyle";
import { Toaster } from 'react-hot-toast';
import TrakleadLoader from "../../UI/Loader";
const Header = () => {
    return (
        <HeaderTop>
            <Toaster />            
            <TopBar />            
        </HeaderTop>
    );
}

export default Header;