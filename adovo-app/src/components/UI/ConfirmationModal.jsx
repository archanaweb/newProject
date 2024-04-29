import React from 'react';
import {useSelector, useDispatch} from 'react-redux';
import { closeModal } from '../../redux/reducers/ui/modalSlice';
import styled from 'styled-components';

const ModalWrapper = styled.div`

&.show{
    display: block;
    background: rgba(0, 0, 0, 0.41);
    overflow: hidden auto;
    z-index: 9999999;
}

.modal-confirm {		
	color: #636363;
	width: 400px;
}
.modal-confirm .modal-content {
	padding: 10px;
	border-radius: 5px;
	border: none;
	text-align: center;
	font-size: 14px;
}
.modal-confirm .modal-header {
	border-bottom: none;  
    display: block; 
	position: relative;
}
.modal-confirm h4 {
	text-align: center;
	font-size: 26px;
	margin: 30px 0 -10px;
}
.modal-confirm .close {
	position: absolute;
	top: -5px;
	right: -2px;
}
.modal-confirm .modal-body {
	color: #6c6c6c;
    line-height: 24px;
}
.modal-confirm .modal-footer {
	border: none;
	text-align: center;		
	border-radius: 5px;
	font-size: 13px;
	padding: 10px 15px 25px;
}
.modal-confirm .modal-footer a {
	color: #999;
}		
.modal-confirm .icon-box {
	width: 80px;
	height: 80px;
	margin: 0 auto;
	border-radius: 50%;
	z-index: 9;
	text-align: center;
	border: 3px solid #20a33d;
}
.modal-confirm .icon-box i {
	color: #20a33d;
	font-size: 46px;
	display: inline-block;
	margin-top: 13px;
}
.modal-confirm .btn, .modal-confirm .btn:active {
	color: #fff;
	border-radius: 4px;
	background: #60c7c1;
	text-decoration: none;
	transition: all 0.4s;
	line-height: normal;
	min-width: 120px;
	border: none;
	min-height: 40px;
	border-radius: 3px;
	margin: 0 5px;
}
.modal-confirm .btn-secondary {
	background: #c1c1c1;
}
.modal-confirm .btn-secondary:hover, .modal-confirm .btn-secondary:focus {
	background: #a8a8a8;
}
.modal-confirm .btn-danger {
	background: #f15e5e;
}
.modal-confirm .btn-danger:hover, .modal-confirm .btn-danger:focus {
	background: #ee3535;
}
.trigger-btn {
	display: inline-block;
	margin: 100px auto;
}

`
 
const ConfirmationModal = ({children, title, action}) => {

    const showModal = useSelector(state => state.modal.showModal);
    const dispatch = useDispatch();
    return (
        <ModalWrapper className={showModal? "modal fade show": "modal fade"} id="largeModal"  tabIndex="-1" role="dialog" aria-labelledby="basicModal" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered modal-md modal-confirm">
                <div className="modal-content">
                    <div className="modal-header">
                        <div class="icon-box">
                            <i class="las la-check"></i>
                        </div>
                        <h4 className="modal-title" id="myModalLabel">{title}</h4>
                        {/* <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={() => dispatch(closeModal())}>
                            <span aria-hidden="true">&times;</span>
                        </button> */}
                    </div>
                    <div className="modal-body">
                        {children}
                    </div>
                    <div className="modal-footer justify-content-center">
                        {action}
                    </div>
                </div>
            </div>
        </ModalWrapper>
    )
}

export default ConfirmationModal;
