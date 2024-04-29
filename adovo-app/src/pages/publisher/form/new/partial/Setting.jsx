import React from 'react';
import { useNavigate } from "react-router-dom";

const Setting = () => {
    const navigate = useNavigate();
    return (
        <div className="rounded px-4">
            <h4 className="mb-4">Setting</h4> 
                <div className="row">

                    <div className="col-md-12 mb-2">
                        <label className="fancy">Generate API Key</label>
                    </div>

                    <div className="col-md-12 mb-2">
                        <p>You're ready to start developing with Trackier Publisher API API key for this Publisher is not generated</p>
                    </div>

                    <div className="col-md-12 mb-2">
                        <p>
                            <button className="btn-info">Generate API Key</button>
                        </p>
                    </div>

                </div>
                <div className="row mt-4">
                    <div className="col-md-12 text-right">
                    <button type="button" onClick={() => navigate('/publishers')} className="btn-info btn-save mr-2">Go To Publishers</button>                   
                    </div>
                </div> 
        </div>
    )
}

export default Setting;
