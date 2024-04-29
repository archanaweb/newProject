import React from 'react';
import { useDispatch } from 'react-redux';
import { showModal } from "../../../../redux/reducers/ui/modalSlice";

const ExportClick = () => {
    const dispatch = useDispatch();
    return (
        <>           
            <button onClick={() => dispatch(showModal())} className="btn-blue btn float-right">
                <i className="las la-cog mr-1"></i>Column
            </button>

            {/* <button className="btn-blue btn float-right mr-2">
                <i className="las la-download mr-1"></i>Export
            </button> */}
        </>
    )
}

export default ExportClick
