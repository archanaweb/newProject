import React, {useState, useEffect} from "react";
import {Link} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { refreshTable } from "../../../../redux/reducers/advertiser/advertiserSlice";
import { notifyError, notifySuccess } from "../../../../services/notification";
import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import CheckPermission from '../../../../components/UI/CheckPermission';
import {CREATE_ADVERTISER, UPDATE_ADVERTISER} from '../../../../constants/permission';
import { showLoader, hideLoader } from "../../../../redux/reducers/ui/loaderSlice";

const ActionFilter  = () => {
    const selectedAdvertiserIds = useSelector(state => state.advertiser.selectedAdvertiserIds);
    const [rowSelected, setRowSelected] = useState(true);
    const dispatch = useDispatch();
    
    const updateStatus = (updatedStatus) => {
        dispatch(showLoader());
        const payload = {
            "kind":"traklead.Advertiser",
            "status": updatedStatus,
            "ids": selectedAdvertiserIds
        }
        axios.put(`${BASE_SERVER_URL}/advertisers/updateStatusByIds`, payload)
        .then(response => {
            notifySuccess(`Selected advertiser status (${updatedStatus}) updated successfully`);
            dispatch(hideLoader());
            setTimeout(() => dispatch(refreshTable()), 1000);
        })
        .catch(error => {
            dispatch(hideLoader());
            notifyError("Error while updating advertiser status!");
        });
    }
    
    useEffect(() => {
        setRowSelected(!(selectedAdvertiserIds && selectedAdvertiserIds.length > 0))
    }, [selectedAdvertiserIds]);


    return (
        <div className="topFilter">

            <div className="row align-items-center m-0">
                <div className="col-lg-12 p-0">  
                    <CheckPermission permission={CREATE_ADVERTISER}>
                        <Link to="/advertiser/add/" className="btnaddPublisher btn-link mr-2">
                            <i className="las la-plus font-size-10"></i> Add Advertiser
                        </Link>
                    </CheckPermission>
                    <CheckPermission permission={UPDATE_ADVERTISER}>
                        <button className="btnBulk" onClick={() => updateStatus("ACTIVE")} disabled={rowSelected}>
                            <i className="las la-check-circle mr-1"></i>Active
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("INACTIVE")} disabled={rowSelected}>
                            <i className="las la-pause-circle mr-1"></i>Inactive
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("PENDING")} disabled={rowSelected}>
                            <i className="las la-times-circle mr-1"></i>Pending
                        </button>
                    </CheckPermission>           
                   
                    {/* <a href="#" className="btnBulk float-right">
                    <   i className="las la-upload"></i> Import
                    </a>                           */}
                    
                </div>

            </div>

        </div>         
    );
}

export default ActionFilter;