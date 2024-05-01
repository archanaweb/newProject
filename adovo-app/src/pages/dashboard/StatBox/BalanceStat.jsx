import React from "react";

const BalanceStat  = () => {
    return (        
        <div className="col-xl-3 col-md-6 statsCard pl-0 pr-0">
            <div className="card">
              <div className="card-body">
              <h4 className="h6 text-dark font-weight-bold">Payout</h4>
                <div className="d-flex align-items-center">
                  <div className="flex-grow-1 overflow-hidden">
                    <p className="title text-muted text-truncate mb-0"> Today</p>
                  </div>
                  {/* <div className="flex-shrink-0 statsUp">
                    <h5 className="text-success fs-14 mb-0">
                      <select name="currency" className="currencyFilter">
                        <option>USD</option>
                        <option>INR</option>
                        <option>EURO</option>
                      </select>
                    </h5>
                  </div> */}
                </div>
                <div className="d-flex align-items-center justify-content-between mt-3 border-bottom">
                  <div className="cardFooter">
                    <h4 className="fs-22 fw-semibold ff-secondary mb-0">
                      <span className="counter-value">
                        0                               
                      </span>
                    </h4>
                    {/* <a href="#" className="text-decoration-underline">View Report</a> */}
                  </div>
                  <div className="flex-shrink-0 statsUp">
                    <h5 className="text-success fs-14 mb-0"> +6 %
                    </h5>                      
                  </div>
                  {/* <div className="avatar-sm flex-shrink-0">
                    <span className="avatar-title bg-soft-primary rounded fs-3">
                      <i className="las la-wallet text-Primary"></i>
                    </span>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
    );
}

export default BalanceStat;