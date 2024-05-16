import React from "react";
import {ContentHeader} from "./PageHeaderStyle";

const PageHeader = () => {
    return (
        <ContentHeader>
            <div className="container-fluid">
                <div className="mainTopbar">
                    <h3 className="h5 p-2 py-3 mb-0">Header heading</h3>
                </div>
            </div>
        </ContentHeader>
    );
}

export default PageHeader;