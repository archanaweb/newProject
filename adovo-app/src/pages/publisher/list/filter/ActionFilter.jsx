import React, {useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import { notifySuccess, notifyError } from "../../../../services/notification";
import {refreshTable} from "../../../../redux/reducers/publisher/publisherSlice";
import CheckPermission from "../../../../components/UI/CheckPermission";
import { CREATE_PUBLISHER, UPDATE_PUBLISHER } from "../../../../constants/permission";
import { showLoader, hideLoader} from '../../../../redux/reducers/ui/loaderSlice';
const ActionFilter  = () => {
    const selectedPublisherIds = useSelector(state => state.publisher.selectedPublisherIds);
    const [rowSelected, setRowSelected] = useState(true);
    const dispatch = useDispatch();
    
    const updateStatus = (updatedStatus) => {
        dispatch(showLoader());
        const payload = {
            "kind":"traklead.Publisher",
            "status": updatedStatus,
            "ids": selectedPublisherIds
        }
        axios.put(`${BASE_SERVER_URL}/publishers/updateStatusByIds`, payload)
        .then(response => {
            dispatch(hideLoader());
            notifySuccess(`Selected publishers status (${updatedStatus}) updated successfully`);
            setTimeout(() => dispatch(refreshTable()), 1000);
        })
        .catch(error => {
            dispatch(hideLoader());
            notifyError("Error while updating publisher status!");
        });
    }

    useEffect(() => {
        setRowSelected(!(selectedPublisherIds && selectedPublisherIds.length > 0))
    }, [selectedPublisherIds]);

    return (
        <div className="topFilter">
            <div className="">
                <div className="selectAction" disabled={rowSelected}>  
                    <CheckPermission permission={UPDATE_PUBLISHER}>
                        <button className="btnBulk" onClick={() => updateStatus("ACTIVE")} >
                            <i className="las la-check-circle mr-1"></i>Active
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("INACTIVE")}>
                            <i className="las la-pause-circle mr-1"></i>Inactive
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("PENDING")}>
                            <i className="las la-times-circle mr-1"></i>Pending
                        </button>
                    </CheckPermission>
                </div>

            </div>

        </div>         
    );
}

export default ActionFilter;