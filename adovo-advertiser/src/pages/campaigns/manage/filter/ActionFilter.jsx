import React, {useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

// import axios from "../../../../services/axios";
// import { BASE_SERVER_URL } from "../../../../constants/constants";
// import { notifySuccess, notifyError } from "../../../../services/notification";
// import {refreshTable} from "../../../../redux/reducers/campaign/campaignSlice";
// import CheckPermission from "../../../../components/UI/CheckPermission";
// import { CREATE_CAMPAIGN, UPDATE_CAMPAIGN } from "../../../../constants/permission";
// import {showLoader, hideLoader} from '../../../../redux/reducers/ui/loaderSlice';

const ActionFilter  = () => {

    // const selectedCampaignIds = useSelector(state => state.campaign.selectedCampaignIds);
    // const [rowSelected, setRowSelected] = useState(true);
    // const dispatch = useDispatch();
    
    // const updateStatus = (updatedStatus) => {
    //     dispatch(showLoader());
    //     const payload = {
    //         "kind":"traklead.Campaign",
    //         "status": updatedStatus,
    //         "ids": selectedCampaignIds
    //     }
    //     axios.put(`${BASE_SERVER_URL}/campaign/updateStatusByIds`, payload)
    //     .then(response => {
    //         dispatch(hideLoader());
    //         notifySuccess(`Selected campaigns status (${updatedStatus}) updated successfully`);
    //         setTimeout(() => dispatch(refreshTable()), 1000);
    //     })
    //     .catch(error => {
    //         dispatch(hideLoader());
    //         notifyError("Error while updating campaigns status!");
    //     });
    // }

    // const updatePrivacy = (privacy) => {
    //     const payload = {
    //         "kind":"traklead.Campaign",
    //         "privacy": privacy,
    //         "ids": selectedCampaignIds
    //     }
    //     axios.put(`${BASE_SERVER_URL}/campaign/updatePrivacyByIds`, payload)
    //     .then(response => {
    //         notifySuccess(`Selected campaigns privacy (${privacy}) updated successfully`);
    //         setTimeout(() => dispatch(refreshTable()), 1000);
    //     })
    //     .catch(error => {
    //         notifyError("Error while updating campaigns privacy!");
    //     });
    // }

    // useEffect(() => {
    //     setRowSelected(!(selectedCampaignIds && selectedCampaignIds.length > 0))
    // }, [selectedCampaignIds]);

    return (
        <div className="topFilter"> 

            <div className="row align-items-center m-0">
                <div className="col-lg-12 p-0">  
                                       
                    {/* <a href="#" className="btnBulk float-right">
                        <i className="las la-chart-pie"></i> Report
                    </a>
                    <a href="#" className="btnBulk float-right">
                    <   i className="las la-bullhorn"></i> Conversion
                    </a>
                    <a href="#" className="btnBulk float-right">
                        <i className="las la-crosshairs"></i> Click
                    </a>
                    <button className="btnBulk float-right">
                        <i className="las la-download mr-1"></i>Export
                    </button>           */}
                    
                </div>

            </div>

        </div>         
    );
}

export default ActionFilter;