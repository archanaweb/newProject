import React from "react";
import { Link } from "react-router-dom";
import CheckPermission from "../../../../UI/CheckPermission";
import { 
    VIEW_PUBLISHER, APPROVED_OR_DECLINE_CAMPAIGN, VIEW_CONVERSIONS, VIEW_PUBLISHER_POSTBACK_LOG,
    VIEW_ADVERTISER_SENT_LOG
} from "../../../../../constants/permission";

const ShortcutLink = () => {    
    return (
        <ul className="navbar-nav whiteSpace">   
            <CheckPermission permission={APPROVED_OR_DECLINE_CAMPAIGN}>       
                <li className="nav-item navRequest navRequest2">
                    <Link className="nav-link ntop" data-toggle="dropdown" to="/campaigns/request">
                        <i className="las la-envelope-open-text mr-1"></i>Campaign Request
                        <sup className="supCount">2</sup>
                    </Link>
                </li>
            </CheckPermission>
            <CheckPermission permission={VIEW_PUBLISHER}>
                <li className="nav-item navRequest navRequest2">
                    <Link className="nav-link ntop" data-toggle="dropdown" to="/publishers/PENDING">
                        <i className="las la-user-plus mr-1"></i>Pending Publisher 
                        <sup className="supCount">2</sup>
                    </Link>
                </li> 
            </CheckPermission>
            <CheckPermission permission={VIEW_CONVERSIONS}>
                <li className="nav-item navRequest">
                    <Link className="nav-link ntop" data-toggle="dropdown" to="/transactions/conversions">
                        <i className="lar la-file-excel mr-1"></i>Conversions
                    </Link>
                </li> 
            </CheckPermission>
            <li className="nav-item navRequest">
                <Link className="nav-link ntop" data-toggle="dropdown" to="report/campaign">
                    <i className="las la-file-invoice-dollar mr-1"></i>Campaign Report
                </Link>
            </li> 
            <CheckPermission permission={VIEW_ADVERTISER_SENT_LOG}>
                <li className="nav-item navRequest">
                    <Link className="nav-link ntop" data-toggle="dropdown" to="/transactions/advertiser-sent-logs">
                        <i className="las la-tools mr-1"></i>Advertiser Sent Logs 
                    </Link>
                </li>
            </CheckPermission>
            <CheckPermission permission={VIEW_PUBLISHER_POSTBACK_LOG}> 
                <li className="nav-item navRequest">
                    <Link className="nav-link ntop" data-toggle="dropdown" to="/transactions/publisher-postback-logs">
                        <i className="las la-puzzle-piece mr-1"></i>Publisher Postback Logs
                    </Link>
                </li>
            </CheckPermission>
            <li className="nav-item navRequest">
                <a className="nav-link ntop" data-toggle="dropdown" href="#">
                    <i className="las la-link mr-1"></i>Tracking Link 
                </a>
            </li>        
        </ul>
    )
   
}

export default ShortcutLink;


