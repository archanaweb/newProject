import React from "react";
import { useDispatch } from "react-redux";
import { togglePushMenu } from "../../../../../redux/reducers/ui/menuToggleSlice";

const PushMenu = () => {
    const dispatch = useDispatch()
    return (
        <>            
            <li className="nav-item mr-4">
                <button className="sidebar-toggle" onClick={() => dispatch(togglePushMenu())} data-toggle="push-menu" role="button">
                    <i className="las la-bars"></i>
                </button>
                
            </li>           
        </>
    )
   
}

export default PushMenu;
