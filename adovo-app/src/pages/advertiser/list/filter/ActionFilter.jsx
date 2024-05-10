import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { refreshTable } from '../../../../redux/reducers/advertiser/advertiserSlice';
import { notifyError, notifySuccess } from '../../../../services/notification';
import axios from '../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../constants/constants';
import CheckPermission from '../../../../components/UI/CheckPermission';
import {
  CREATE_ADVERTISER,
  UPDATE_ADVERTISER,
} from '../../../../constants/permission';
import {
  showLoader,
  hideLoader,
} from '../../../../redux/reducers/ui/loaderSlice';
import Select from 'react-select';

const options = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'INACTIVE', label: 'Inactive' },
  { value: 'PENDING', label: 'Pending' },
];

const ActionFilter = () => {
  const selectedAdvertiserIds = useSelector(
    (state) => state.advertiser.selectedAdvertiserIds
  );
  const [rowSelected, setRowSelected] = useState(true);
  const dispatch = useDispatch();

  const updateStatus = (updatedStatus) => {
    dispatch(showLoader());
    const payload = {
      kind: 'traklead.Advertiser',
      status: updatedStatus,
      ids: selectedAdvertiserIds,
    };
    axios
      .put(`${BASE_SERVER_URL}/advertisers/updateStatusByIds`, payload)
      .then((response) => {
        notifySuccess(
          `Selected advertiser status (${updatedStatus}) updated successfully`
        );
        dispatch(hideLoader());
        setTimeout(() => dispatch(refreshTable()), 1000);
      })
      .catch((error) => {
        dispatch(hideLoader());
        notifyError('Error while updating advertiser status!');
      });
  };

  useEffect(() => {
    setRowSelected(
      !(selectedAdvertiserIds && selectedAdvertiserIds.length > 0)
    );
  }, [selectedAdvertiserIds]);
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
    <div className="selectAction">
      <CheckPermission permission={UPDATE_ADVERTISER}>
      <Select
                        onChange={(e) => updateStatus(e.target.value)}
                        options={options}
                        placeholder="Action"
                        styles={customStyles}
                    />
        {/* <button className="btnBulk" onClick={() => updateStatus('ACTIVE')}>
          <i className="las la-check-circle mr-1"></i>Active
        </button>
        <button className="btnBulk" onClick={() => updateStatus('INACTIVE')}>
          <i className="las la-times-circle mr-1"></i>Inactive
        </button>
        <button className="btnBulk" onClick={() => updateStatus('PENDING')}>
          <i className="las la-pause-circle mr-1"></i>Pending
        </button> */}
      </CheckPermission>
    </div>

    // {/* <a href="#" className="btnBulk float-right">
    //             <   i className="las la-upload"></i> Import
    //             </a>                           */}
  );
};

export default ActionFilter;
