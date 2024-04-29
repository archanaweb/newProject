import React from "react";

const ClickStat  = () => {
    return (
        <div className="col-lg-3 col-6 pl-0 pr-0 statBox">        
            <div className="card">
                <div className="card-body">
                    <div className="mini-stat">
                        <span className="mini-stat-icon bg-purple me-0 float-end">
                            <i className="las la-mouse-pointer"></i>
                        </span>
                        <div className="mini-stat-info">
                            <span className="counter text-purple">25140</span>
                            Total Sales
                        </div>
                        <p className="font-13 mb-0 mt-4 text-muted">Total income: $22506 <span className="float-end"><i className="las la-caret-up"></i>10.25%</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
} 

export default ClickStat;