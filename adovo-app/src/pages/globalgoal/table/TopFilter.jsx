import React from "react";
import { Link } from "react-router-dom";

const TopFilter  = () => {

    return (      
                       
        <div className="topFilter my-1"> 

            <div className="row align-items-center m-0">
                <div className="col-lg-12 p-0">                     
                    <Link to='/goal/add' className="btnaddPublisher btn-link mr-2">
                        <i className="las la-plus font-size-10"></i> Add Goal
                    </Link>                    
                </div>
            </div>

        </div>                         
                        
       
    );
}

export default TopFilter;