import React from "react";
import PushMenu from "./PushMenu/PushMenu";
import SiteLogo from "./SiteLogo/SiteLogo";
import AlertNotification from "./AlertNotification/AlertNotification";
import UserNav from "./UserNav/UserNav";

import {MainHeader, TopNav} from "./TopBarStyle";

const TopBar = () => {
    return (
        <>
            <MainHeader className="bg-white">
                <TopNav className="navbar navbar-expand navbar-white navbar-light bg-shadow">
                    <ul className="navbar-nav mr-4">
                        <PushMenu />
                        <SiteLogo />
                    </ul>                   
                    <AlertNotification />
                    <UserNav />
                </TopNav>
            </MainHeader>
        </>
    );
}

export default TopBar;