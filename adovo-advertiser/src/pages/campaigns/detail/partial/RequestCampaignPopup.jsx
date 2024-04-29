import React, {useState} from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Modal from '../../../../components/UI/Modal';
import { closeModal } from '../../../../redux/reducers/ui/modalSlice';
import axios from '../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../constants/constants';
import { notifySuccess, notifyError } from '../../../../services/notification';
import {showLoader, hideLoader} from '../../../../redux/reducers/ui/loaderSlice';

const RequestCampaignPopup = ({campaignId}) => {
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const publisher = useSelector(state => state.publisher.detail);
    const dispatch = useDispatch();

    const close = () => {  
        setComment('');        
        setError('');        
        dispatch(closeModal());
    }

    const updateComment = (e) => {
        setComment(e.target.value);
        setError('');
        if(e.target.value === '') {
            setError('Note is mandatory!')    
        }
    }

    const requestCampain = () => {
        if(comment === '') {
            setError('Note is mandatory!')
            return;
        } 
        dispatch(showLoader());
        const payload = {
            "kind":"traklead.CampaignRequest",
            "campaignId": campaignId,
            "publisherId": publisher.id,
            "comment": comment
        }
        axios.post(`${BASE_SERVER_URL}/campaign-request`, payload)
        .then(response => {
            dispatch(hideLoader());
            notifySuccess(`Campaign requested successfully`);
            setTimeout(() => close(), 1000);
        })
        .catch(error => {
            dispatch(hideLoader());
            notifyError("Error while making campaign request!");
        });         
    }
    
    const Action  = () => <>
        <button type="button" onClick={() => requestCampain()} className="btn btn-blue">Submit</button>
        <button type="button" onClick={() => close()} className="btn btn-blue">Close</button>
    </>

    return (
        <Modal title="Request Offer" action={<Action />}>
            <div className="row">
                <div className="col-md-12 form-group">
                    <label className="fancy">Note</label> 
                    <textarea value={comment} onChange={updateComment} className="form-control"></textarea>
                    {error !== '' && (
                        <div style={{fontSize: '12px', color: '#e31515', fontWeight: 'bold', margin: '5px 0 0'}}>{error}</div>
                    )} 
                </div> 
            </div>
        </Modal>
    )
}

export default RequestCampaignPopup