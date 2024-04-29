import React from 'react'

function Setting() {
    return (
        <div className="card DetailCard equalHeight-1 bg-shadow mb-2 list">
        
            <div className="card-header bg-white height-92">
                <h4 className="card-title m-0 mb-2">API Key</h4>
            </div>

            <div className="card-body">
                
            <div className="row m-0">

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
            </div>
        </div>
    )
}

export default Setting
