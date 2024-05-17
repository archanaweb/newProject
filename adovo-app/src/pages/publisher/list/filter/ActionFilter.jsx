import React, {useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Select from 'react-select';
import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import { notifySuccess, notifyError } from "../../../../services/notification";
import {refreshTable} from "../../../../redux/reducers/publisher/publisherSlice";
import CheckPermission from "../../../../components/UI/CheckPermission";
import { CREATE_PUBLISHER, UPDATE_PUBLISHER } from "../../../../constants/permission";
import { showLoader, hideLoader} from '../../../../redux/reducers/ui/loaderSlice';
const options = [
    { value: 'ACTIVE', label: 'Active' },
    { value: 'INACTIVE', label: 'Inactive' },
    { value: 'PENDING', label: 'Pending' },
  ];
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
        console.log('selectedPublisherIds', selectedPublisherIds.length > 0)
        console.log('selectedPublisherIds', selectedPublisherIds)
    }, [selectedPublisherIds]);
    const customStyles = {
        control: (provided, state) => ({
          ...provided,
        //   border: state.isFocused ? '2px solid #5e9fff' : '1px solid #ccc',
          boxShadow: state.isFocused ? '0 0 0 2px rgba(94, 159, 255, 0.3)' : 'none',
          '&:hover': {
            borderColor: '#5e9fff',
            minHeight: '35px',
          },
          fontSize: '13px', // Custom font size
          width: '100%',
        }),
        menu: (provided, state) => ({
            ...provided,
            width: '200px',
            fontSize: '13px',
            right: 0, // Custom width for the dropdown menu
          }),
        // You can customize other parts of the component similarly
      };

    return (
     <div className="actionFilter">
           {!rowSelected && <> <div className="selectAction rounded mb-2">  
                {/* <CheckPermission permission={UPDATE_PUBLISHER}> */}
                {/* <Select
                    onChange={(e) => updateStatus(e.target.value)}
                    options={options}
                    placeholder="Action"
                    styles={customStyles}
                /> */}
                    {/* <button className="btnBulk" onClick={() => updateStatus("ACTIVE")} >
                        <i className="las la-check-circle mr-1"></i>Active
                    </button>
                    <button className="btnBulk" onClick={() => updateStatus("INACTIVE")}>
                        <i className="las la-pause-circle mr-1"></i>Inactive
                    </button>
                    <button className="btnBulk" onClick={() => updateStatus("PENDING")}>
                        <i className="las la-times-circle mr-1"></i>Pending
                    </button> */}
                {/* </CheckPermission> */}
                <div>
                    <p className="mb-0 text-white font-bold">Selected {selectedPublisherIds.length} Publishers</p>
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