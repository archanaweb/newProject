import React, {useState} from 'react';
import { useDispatch } from 'react-redux';

import Modal from '../../../../components/UI/Modal';
import { closeModal } from '../../../../redux/reducers/ui/modalSlice';
import axios from '../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../constants/constants';
import { notifySuccess, notifyError } from '../../../../services/notification';
import {showLoader, hideLoader} from '../../../../redux/reducers/ui/loaderSlice';
import { fetchCategories } from '../../../../redux/reducers/campaign/campaignSlice';

const CategoryPopup = ({values, setValues}) => {  

  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const dispatch = useDispatch();
  
  const close = () => {
    setName("");
    setError("");
    dispatch(closeModal());   
  }

  const onApply = () => {
      if(name === '') {
        setError("Category name is required");
        return;  
      }
      setPending(true);
      dispatch(showLoader());
      axios({
          method: 'post',
          url: `${BASE_SERVER_URL}/categories`,
          data: {
              kind: 'traklead.Category',
              name
          }
      })
      .then(response => {
          setPending(false);
          dispatch(hideLoader());
          notifySuccess(`Category created successfully`);
          dispatch(fetchCategories());
          setName('');
          setValues("categoryList", [...values, name]);
          setTimeout(() => {
              dispatch(closeModal()); 
          }, 100);
      })
      .catch(error => {
          setPending(false);
          dispatch(hideLoader());
          notifyError(`Error while creating Category!`);
          setTimeout(() => {
            dispatch(closeModal()); 
          }, 100); 
      });        
             
  }

  const Action  = () => <>
        <button type="button" className="btn btn-blue"onClick={() => onApply()} disabled={pending}>Apply</button>
        <button type="button" onClick={() => close()} className="btn btn-blue" data-dismiss="modal" disabled={pending}>Close</button>
    </>

    return (
      <Modal title="Add Category" action={<Action />}>
        <div className="row">
          
            <div className="col-md-12 form-group">
              <p className="mt-2">Enter Category Name</p> 
              <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)}/> 
              {error !== '' && (
                <div className='error'>{error}</div>
              )}                     
            </div> 
            
        </div>
    </Modal>
    );
  };

export default CategoryPopup
