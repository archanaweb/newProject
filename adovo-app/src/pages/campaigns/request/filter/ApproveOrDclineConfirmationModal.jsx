import React from 'react';
import styled from 'styled-components';
import {useSelector, useDispatch} from 'react-redux';

import { closeApproveOrDeclineCampaignDialog } from '../../../../redux/reducers/campaign/campaignRequestSlice';
import { BASE_SERVER_URL } from '../../../../constants/constants';
import axios  from '../../../../services/axios';
import { notifySuccess, notifyError } from "../../../../services/notification";
import { 
    refreshTable,
} from "../../../../redux/reducers/campaign/campaignRequestSlice"; 

const ModalWrapper = styled.div`

&.show{
    display: block;
    background: rgba(0, 0, 0, 0.41);
    overflow: hidden auto;
    z-index: 9999999;
}

.modal-content{

    .modal-header{
        
        padding: 10px 15px;

        .modal-title{
            line-height: 1.5;
            font-size: 17px;
            color: #333;
        }

        .close {
            padding: 2px 9px;
            margin: 0 0px 0;
            position: relative;
            top: -25px;
            left: 35px;
            z-index: 1;
            background-color: #fff;
            border-radius: 50px;
            opacity: 1;
        }
    }

    .modal-body{

        p {
            font-size: 13px;
            color: #000000;
            font-weight: 700;
        }
        
        .btn-blue {
            background: #1d76f9;
            color: #fff;
            padding: 4px 6px;
            font-size: 13px;
            border-radius: 2px;

            &:focus {               
                outline: 0;
            }
        }       
        
        .custom-control .custom-control-label {
            font-size: 12px;
            font-weight: 600;
            color: #282828;
            letter-spacing: 0.5px;
        }
    }   

}
`

const ConfirmationModal = () => {  

    const approveOrDclineCamapign = useSelector(state => state.campaignRequest.approveOrDclineCamapign);
    const dispatch = useDispatch();

    const onClose = () => {
        dispatch(closeApproveOrDeclineCampaignDialog());    
    }

    const onApply = () => {
        const payload = {
            "kind":"traklead.ApproveOrDeclineCampaign",
            "campaignId": approveOrDclineCamapign.id,
            "publisherId": approveOrDclineCamapign.publisherId,
            "action": approveOrDclineCamapign.action
        }
        axios.post(`${BASE_SERVER_URL}/campaign-requests/approved-or-decline`, payload)
        .then(response => {
            notifySuccess(`${approveOrDclineCamapign.title} ${approveOrDclineCamapign.action} successfully`);
            setTimeout(() => {
                dispatch(closeApproveOrDeclineCampaignDialog());
                dispatch(refreshTable());
            }, 1000);
        })
        .catch(error => {
            notifyError(`Error while ${approveOrDclineCamapign.action} campaign!`);
            dispatch(closeApproveOrDeclineCampaignDialog());
        });
        
    }

    return (
        <ModalWrapper className={approveOrDclineCamapign.showDialog? "modal fade show": "modal fade"} id="largeModal"  tabIndex="-1" role="dialog" aria-labelledby="basicModal" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h4 className="modal-title" id="myModalLabel">{approveOrDclineCamapign.action} Campaign</h4>
                    </div>
                    <div className="modal-body">
                        <p>Are you sure want to {approveOrDclineCamapign.action} <b>{approveOrDclineCamapign.title}</b></p>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn" onClick={() => onApply()}>Yes</button>
                        <button type="button" onClick={() => onClose()} className="btn">No</button>
                    </div>
                </div>
            </div>
        </ModalWrapper>
    );
  };

export default ConfirmationModal
