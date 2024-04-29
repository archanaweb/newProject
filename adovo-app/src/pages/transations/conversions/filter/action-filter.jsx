import React, {useState, useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";

import { refreshTable } from "../../../../redux/reducers/conversion/conversions-slice";
import { notifyError, notifySuccess } from "../../../../services/notification";
import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import CheckPermission from '../../../../components/UI/CheckPermission';
import {VIEW_CONVERSIONS} from '../../../../constants/permission';
import { showLoader, hideLoader } from "../../../../redux/reducers/ui/loaderSlice";

import ExportClick from "./export-click";

const ActionFilter = ({show}) => {
    const selectedConversionIds = useSelector(state => state.conversion.selectedConversionIds);
    const [rowSelected, setRowSelected] = useState(true);
    const dispatch = useDispatch();
    
    const updateStatus = (updatedStatus) => {
        dispatch(showLoader());
        const payload = {
            "kind":"traklead.Conversion",
            "status": updatedStatus,
            "ids": selectedConversionIds
        }
        axios.put(`${BASE_SERVER_URL}/conversions/updateStatusByIds`, payload)
        .then(response => {
            notifySuccess(`Selected conversion status (${updatedStatus}) updated successfully`);
            dispatch(hideLoader());
            setTimeout(() => dispatch(refreshTable()), 1000);
        })
        .catch(error => {
            dispatch(hideLoader());
            notifyError("Error while updating conversion status!");
        });
    }
    
    useEffect(() => {
        setRowSelected(!(selectedConversionIds && selectedConversionIds.length > 0))
    }, [selectedConversionIds]);


    return (
        <div className="topFilter">

            <div className="row align-items-center m-0">
                <div className="col-lg-12 p-0">  
                   {show? 
                    <CheckPermission permission={VIEW_CONVERSIONS}>
                        <button className="btnBulk" onClick={() => updateStatus("APPROVED")} disabled={rowSelected}>
                            <i className="las la-check-circle mr-1"></i>Approved
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("PENDING")} disabled={rowSelected}>
                            <i className="las la-pause-circle mr-1"></i>Pending
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("DECLINED")} disabled={rowSelected}>
                            <i className="las la-times-circle mr-1"></i>Declined
                        </button>
                        <button className="btnBulk" onClick={() => updateStatus("HOLD")} disabled={rowSelected}>
                            <i className="las la-times-circle mr-1"></i>Hold
                        </button>
                    </CheckPermission>           
                    : null}
                    <ExportClick />
                    
                </div>

            </div>

        </div>         
    );
}

export default ActionFilter
