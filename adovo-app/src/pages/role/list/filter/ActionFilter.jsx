import React from "react";
import { Link } from "react-router-dom";
import CheckPermission from "../../../../components/UI/CheckPermission";
import { CREATE_ROLE } from "../../../../constants/permission";

const ActionFilter  = () => {
    return (
        <div className="topFilter">

            <div className="row align-items-center m-0">
                <div className="col-lg-12 p-0">  
                    <CheckPermission permission={CREATE_ROLE}>
                        <Link to="/role/add/" className="btnaddPublisher btn-link mr-2">
                            <i className="las la-plus font-size-10"></i> Add Role
                        </Link>
                    </CheckPermission>
                </div>

            </div>

        </div>         
    );
}

export default ActionFilter;