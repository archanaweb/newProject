import React, {useState, useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";
import {Link} from "react-router-dom";
import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import { notifySuccess, notifyError } from "../../../../services/notification";
import {refreshTable} from "../../../../redux/reducers/auth/userDetailSlice";
import CheckPermission from "../../../../components/UI/CheckPermission";
import { CREATE_USER, UPDATE_USER } from "../../../../constants/permission";
import { showLoader, hideLoader } from "../../../../redux/reducers/ui/loaderSlice";


const ActionFilter  = () => {
    const selectedUserIds = useSelector(state => state.userDetail.selectedUserIds);
    const [rowSelected, setRowSelected] = useState(true);
    const dispatch = useDispatch();
    
    const updateStatus = (updatedStatus) => {
        dispatch(showLoader());
        const payload = {
            "kind":"traklead.User",
            "status": updatedStatus,
            "ids": selectedUserIds
        }
        axios.put(`${BASE_SERVER_URL}/users/updateStatusByIds`, payload)
        .then(response => {
            dispatch(hideLoader());
            notifySuccess(`Selected user status (${updatedStatus}) updated successfully`);
            setTimeout(() => dispatch(refreshTable()), 1000);
        })
        .catch(error => {
            dispatch(hideLoader());
            notifyError("Error while updating users status!");
        });
    }
    
    useEffect(() => {
        setRowSelected(!(selectedUserIds && selectedUserIds.length > 0))
    }, [selectedUserIds]);


    return (
        <div className="topFilter">

            <div className="row align-items-center m-0">
                <div className="col-lg-12 p-0">  
                    <CheckPermission permission={CREATE_USER}>    
                        <Link to="/manager/add/" className="btnaddPublisher btn-link mr-2">
                            <i className="las la-plus font-size-10"></i> Add Manager
                        </Link>
                    </CheckPermission>
                    <CheckPermission permission={UPDATE_USER}>
                        <button className="btnBulk"  onClick={() => updateStatus("ACTIVE")} disabled={rowSelected}>
                            <i className="las la-check-circle mr-1"></i>Active
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("INACTIVE")} disabled={rowSelected}>
                            <i className="las la-pause-circle mr-1"></i>Inactive
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("PENDING")} disabled={rowSelected}>
                            <i className="las la-times-circle mr-1"></i>Pending
                        </button>
                    </CheckPermission>                
                   
                    
                </div>

            </div>

        </div>         
    );
}

export default ActionFilter;