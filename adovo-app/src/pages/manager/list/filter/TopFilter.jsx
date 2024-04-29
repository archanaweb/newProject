import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setStatusFilterValue } from "../../../../redux/reducers/auth/userDetailSlice";


const TopFilter  = () => {

    const statusFilterValue = useSelector(state => state.userDetail.statusFilterValue);
    const dispatch = useDispatch();

    return (      
                       
        <div className="topFilter pt-3">

            <div className="row align-items-center m-0">
                <div className="col-lg-9 col-sm-12">
                                        
                <div className="row align-items-center">
                
                    <select name="pub_status" value={statusFilterValue} onChange={(e) => dispatch(setStatusFilterValue({status: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Status</option>
                            <option value="ACTIVE">Active</option>
                            <option value="INACTIVE">Inactive</option>
                            <option value="PENDING">Pending</option>
                    </select>    
                                
                </div>                      
                    
                </div>

                {/* <div className="col-lg-3 col-sm-12 text-right p-0">
                    <form method="get" className="ClickForm" action="#">
                        <input type="search" name="OfferStr" placeholder="Search Company Email or Id" />
                        <button type="submit"><i className="las la-search"></i></button>
                    </form>
                </div> */}

            </div>              

        </div>                        
                        
       
    );
}

export default TopFilter;