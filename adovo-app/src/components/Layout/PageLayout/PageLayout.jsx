import React from "react";
import PageHeader from "./PageHeader/PageHeader";
import {ContentWrapper} from "./PageLayoutStyle";
import {useSelector, useDispatch} from "react-redux";
import {Content} from "./PageLayoutStyle";

import TrakleadLoader from "../../UI/Loader"

const PageLayout = ({children}) => {
    
    const pushMenuToggled = useSelector(state => state.menuToggle.togglePushMenu);
    return (
        <ContentWrapper className={pushMenuToggled ? "sidebar-opened" : "sidebar-closed"}>
            <>
            <TrakleadLoader />
            <PageHeader />
                <Content className="PageContent">
                    <div className="container-fluid px-1">
                        {children}
                    </div>
                </Content>
            </>
        </ContentWrapper>
    );
}

export default PageLayout;