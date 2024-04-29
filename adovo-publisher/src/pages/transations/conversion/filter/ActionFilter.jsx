import React, {useState, useEffect} from "react";
import {Link} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { refreshTable } from "../../../../redux/reducers/click/clickSlice";
import { notifyError, notifySuccess } from "../../../../services/notification";
import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";
import { showLoader, hideLoader } from "../../../../redux/reducers/ui/loaderSlice";

import ExportClick from "./ExportClick";

const ActionFilter = ({show}) => {
        
    return (
        <div className="topFilter">
            <div className="row align-items-center m-0">
                <div className="col-lg-12 p-0">  
                   {show? 
                        <p className='font12 m-0 d-inline'>63 results</p>     
                    : null}
                    <ExportClick />
                    
                </div>
            </div>
        </div>         
    );
}

export default ActionFilter
