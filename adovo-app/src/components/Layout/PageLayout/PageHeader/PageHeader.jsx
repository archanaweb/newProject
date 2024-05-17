import React from "react";
import {ContentHeader} from "./PageHeaderStyle";
import { Toaster } from "react-hot-toast";

const PageHeader = ({title}) => {
    return (
        <ContentHeader>
             <Toaster />
            <div className="container-fluid bg-white">
                <div className="mainTopbar">
                    <h3 className="h5 p-2 py-3 mb-0">{title}</h3>
                </div>
            </div>
        </ContentHeader>
    );
}

export default PageHeader;