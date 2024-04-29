import React from 'react'
import { Link } from "react-router-dom";

function RevenuePayout({campaignDetail}) {
    return (
        <div className="card defaultTab offerDetailCard equalHeight-1 bg-shadow mb-2 list">
        
            <div className="card-header bg-white height-92">
                <h4 className="card-title m-0 mb-2">Revenue and Payout
                <span className="float-right">
                    <Link to={`/campaigns/${campaignDetail.id}/goallist`} className="m-l-10 btn-link">
                      <span>Manage</span>
                    </Link>
                  </span>
                </h4>
            </div>

            <div className="card-body p-0">
                
                <div className="table-responsive fancyScroll">
                  <table className="table table-borderless table-centered table-nowrap" role="row">
                     <thead>
                        <tr>
                          <th>Type</th>
                          <th>Currency</th>
                          <th>Revenue</th>
                          <th>Payout</th>
                          <th>Value</th>
                        </tr>
                     </thead>
                     <tbody>
                       {campaignDetail && campaignDetail.revenueAndPayouts ? 
                        campaignDetail.revenueAndPayouts.map((revenueAndPayout, index) => 
                        <tr key={index}>
                          <td>
                            <p className="m-0">
                              {revenueAndPayout.paymentType}
                            </p>
                          </td>
                          <td>
                              <p className="m-0">
                              {revenueAndPayout.paymentCurrency}
                              </p>
                           </td>
                           <td>
                              <p className="m-0">
                              {revenueAndPayout.revenue}
                              </p>
                           </td>
                          <td>
                            <p className="m-0">{revenueAndPayout.payout}</p> 
                          </td> 
                          <td>
                            <p className="m-0">{revenueAndPayout.goalTitle}</p> 
                          </td>
                           
                        </tr>
                        ) : null}                  
                      </tbody>   
                  </table>
                </div>
                
            </div>
        </div>
    )
}

export default RevenuePayout
