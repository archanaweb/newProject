import React, {useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import { notifySuccess, notifyError } from "../../../../services/notification";
import {refreshTable} from "../../../../redux/reducers/campaign/campaignSlice";
import CheckPermission from "../../../../components/UI/CheckPermission";
import { CREATE_CAMPAIGN, UPDATE_CAMPAIGN } from "../../../../constants/permission";
import {showLoader, hideLoader} from '../../../../redux/reducers/ui/loaderSlice';

const ActionFilter  = () => {
    const selectedCampaignIds = useSelector(state => state.campaign.selectedCampaignIds);
    const [rowSelected, setRowSelected] = useState(true);
    const dispatch = useDispatch();
    
    const updateStatus = (updatedStatus) => {
        dispatch(showLoader());
        const payload = {
            "kind":"traklead.Campaign",
            "status": updatedStatus,
            "ids": selectedCampaignIds
        }
        axios.put(`${BASE_SERVER_URL}/campaigns/updateStatusByIds`, payload)
        .then(response => {
            dispatch(hideLoader());
            notifySuccess(`Selected campaigns status (${updatedStatus}) updated successfully`);
            setTimeout(() => dispatch(refreshTable()), 1000);
        })
        .catch(error => {
            dispatch(hideLoader());
            notifyError("Error while updating campaigns status!");
        });
    }

    const updatePrivacy = (privacy) => {
        const payload = {
            "kind":"traklead.Campaign",
            "privacy": privacy,
            "ids": selectedCampaignIds
        }
        axios.put(`${BASE_SERVER_URL}/campaigns/updatePrivacyByIds`, payload)
        .then(response => {
            notifySuccess(`Selected campaigns privacy (${privacy}) updated successfully`);
            setTimeout(() => dispatch(refreshTable()), 1000);
        })
        .catch(error => {
            notifyError("Error while updating campaigns privacy!");
        });
    }

    useEffect(() => {
        setRowSelected(!(selectedCampaignIds && selectedCampaignIds.length > 0))
    }, [selectedCampaignIds]);

    return (
        <div className="actionFilter">
        {!rowSelected && <> <div className="selectAction rounded  mb-2">  
             <div>
                 <p className="mb-0 text-white font-bold">Selected {selectedCampaignIds.length} Publishers</p>
             </div>
             <div className="d-flex justify-content-end align-items-center gap-2">
             <div className="actionOption">
                 <div className="text-white p-2 px-2 d-flex align-items-center gap-2"><i className="fa-solid fa-battery-three-quarters opacity-75"></i> <span>Change status </span></div>
             </div>
             <div className="actionOption">
                 <div className="text-white p-2 px-2 d-flex align-items-center gap-2"><i className="fa-regular fa-user"></i> <span>Assign Manager </span></div>
             </div>
             <div className="actionOption">
                 <div className="text-white p-2 px-2 d-flex align-items-center gap-2"><i className="fa-regular fa-trash-can"></i> <span>Delete </span></div>
             </div>
             </div>
         </div></>}
     </div>  
        
    );
}

export default ActionFilter;