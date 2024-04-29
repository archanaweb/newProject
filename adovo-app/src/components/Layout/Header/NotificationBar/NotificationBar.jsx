import React from "react";
import {NotchArrowLeft, NotchArrowRight, NotifyBar} from "./NotificationBarStyle";

const NotificationBar = () => {
    return (
        <NotifyBar>
            <div className="container-fluid">
                <div className="row m-0">
                    <div className="col-4">
                        <NotchArrowLeft />
                    </div>
                    <div className="col-4 text-center">
                        <p className="m-0">30 days trial period left</p>
                    </div>
                    <div className="col-4">
                        <NotchArrowRight />
                    </div>
                </div>
            </div>
        </NotifyBar>
    );
}

export default NotificationBar;