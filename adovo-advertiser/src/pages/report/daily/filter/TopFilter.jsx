import React from "react";
import { useSelector, useDispatch } from "react-redux";

const TopFilter = () => {
    return (
        
        <>             
            <select name="campaignSelect" className="form-control selectConrol">
                <option value="">All Campaigns</option>                            
            </select>              
        
            <select name="goalSelect" className="form-control selectConrol">
                <option value="">All Goals</option>                            
            </select>                                    
        </>          
    )
}

export default TopFilter
