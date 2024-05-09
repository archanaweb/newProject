import React, { useEffect, useState } from "react";

import TopFilter from "./filter/TopFilter";
import ActionFilter from "./filter/ActionFilter";
import PublisherTable from "./table/PublisherTable";
import {PublisherList} from "./PublishersStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";

const Publishers  = () => {
    const [openModal, setOpenModal] = useState(false)
    const [isChecked, setIsChecked] = useState(false);

    useEffect(()=> {
        if(openModal){
            document.body.classList.add('opened_modal');
        } else {
            document.body.classList.remove('opened_modal');
          }
          return () => {
            document.body.classList.remove('opened_modal');
          };
    },[openModal])

    const handleCheckboxChange = (event) => {
        if (event.target.checked) {
          setIsChecked(true);
        } else {
          setIsChecked(false);
        }
      };
    return (
        <>
        <PageLayout>
        <h3 className="py-3 px-2 h6 text-primary bg-white "><i className="fa-solid fa-user-group"></i> Publishers</h3>
            <PublisherList className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list list_box">
                        <div className="card-body p-0">
                            <TopFilter setOpenModal={setOpenModal}  openModal={openModal}/>
                            <PublisherTable />
                        </div>
                    </div>
                </div>
            </PublisherList>
        </PageLayout>
        <div className="backdrop" onClick={()=> setOpenModal(false)}></div>
         <div className={!openModal ? "addModal" :  "addModal openModal"}>
         <div className="modal-header d-flex justify-content-between align-items-center p-0 py-2">
             <h3 className="h6 text-dark mb-0">ADD PUBLISHER</h3>
             <div className="closeButton" onClick={()=> setOpenModal(false)}><i className="fa-solid fa-xmark text-dark"></i></div>
         </div>
         <div className="pt-4">
            <p className="">Basic Information</p>
                <form className="addForm">
                    <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                    <div className="form-group">
						<label id="email-label" for="email">Email</label>
						<input type="email" name="email" id="email" placeholder="Enter your email" className="form-control" required />
					</div>
                    <div className="form-group">
						<label id="name-label" for="name">Full Name</label>
						<input type="text" name="name" id="name" placeholder="Enter your full name" className="form-control" required />
					</div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                    <div className="form-group">
                        <label for="status">Account Status</label>
                        <select className="form-control" id="status">
                            <option value=''  className="hidden-option" hidden>Select</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                        </div>
                        <div className="form-group">
                            <label for="country">Country</label>
                            <input type="text" className="form-control" id="country" placeholder="Enter country" />
                        </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center gap-4 mb-3"> 
                    <div className="form-group">
                            <label for="company">Company Name (Optional)</label>
                            <input type="text" className="form-control" id="company" placeholder="Company name" />
                        </div>
                    </div>
                    <div className="form-group mb-3">
                                <label for="ReferanceId">Referance Id</label>
                                <input type="text" className="form-control" id="ReferanceId" placeholder="" />
                            </div>
                   
                    <div className="d-flex justify-content-start align-items-center gap-1 mb-2">
                        <input type="checkbox" id="advance" name="advance" value="Advance" checked={isChecked} onChange={handleCheckboxChange} />
                        <label for="fruit1">Advance</label> 
                    </div>
                   {isChecked && <div>
                    <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                        <div className="form-group">
                            <label for="password">Password (Optinal)</label>
                            <input type="password" className="form-control" id="password" placeholder="Enter password" />
                        </div>
                        <div className="form-group">
                            <label for="confirmPassword">Confirm Password (Optinal)</label>
                            <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm password" />
                        </div>
                    </div>
                        <div className="form-group mb-3">
                            <label for="manager">Manager (Optinal)</label>
                            <select className="form-control" id="manager">
                                <option value=''  className="hidden-option" hidden>Select</option>
                            </select>
                        </div>
                        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                            <div className="form-group">
                                <label for="contact">Phone (Optinal)</label>
                                <input type="text" className="form-control" id="contact" placeholder="Phone Number" />
                            </div>
                            <div className="form-group">
                                <label for="skype">Skype (Optinal)</label>
                                <input type="text" className="form-control" id="skype" placeholder="" />
                            </div>
                        </div>
                        <div className="form-group mb-3">
                                <label for="address">Address (Optinal)</label>
                                <input type="text" className="form-control" id="address" placeholder="Your Address" />
                        </div>
                        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                            <div className="form-group">
                                <label for="city">City (Optinal)</label>
                                <input type="text" className="form-control" id="city" placeholder="" />
                            </div>
                            <div className="form-group">
                                <label for="state">State (Optinal)</label>
                                <input type="text" className="form-control" id="state" placeholder="" />
                            </div>
                        </div>
                        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                            <div className="form-group">
                                <label for="zipcode">Zip code (Optinal)</label>
                                <input type="text" className="form-control" id="zipcode" placeholder="" />
                            </div>
                            <div className="form-group">
                                <label for="tags">Tags (Optinal)</label>
                                <input type="text" className="form-control" id="tags" placeholder="" />
                            </div>
                        </div>
                        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
                            <div className="form-group">
                                <label for="username">Username (Optinal)</label>
                                <input type="text" className="form-control" id="username" placeholder="" />
                            </div>
                            <div className="form-group">
                                <label for="texId">Tax Id (Optinal)</label>
                                <input type="text" className="form-control" id="texId" placeholder="" />
                            </div>
                        </div>
                        <div className="form-group">
                                <label for="notes">Notes (Optinal)</label>
                                <textarea type="text" className="form-control" id="notes" placeholder="" />
                                <p><small>The content will not be displayed to publisher</small></p>
                        </div>
                        <hr />
                       <div className="d-flex justify-content-start align-items-center gap-1 mb-2">
                        <input type="checkbox" id="notify" name="notify" />
                        <label for="notify">Notify this user by email</label> 
                    </div>
                    </div>}
                    <div className="pt-3 text-left">
                        <button className="p-2 px-4 border rounded bg-primary btn text-white">Create</button>
                        </div>
                </form>
             </div>
     </div>
     </>
    );
}

export default Publishers;