import React from 'react'
import { Link } from "react-router-dom";

function LandingPage({campaignDetail}) {
    return (
        <div className="card defaultTab offerDetailCard equalHeight-1 bg-shadow mb-2 list">
        
            <div className="card-header bg-white height-92">
                <h4 className="card-title m-0 mb-2">Landing Pages
                  <span className="float-right">
                    <Link to={`/campaigns/${campaignDetail.id}/landingpage`} className="m-l-10 btn-link">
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
                          <th style={{width: "150px"}}>Title</th>
                          <th>URL</th>
                        </tr>
                     </thead>
                     <tbody>
                       {campaignDetail && campaignDetail.landingPages ? 
                        campaignDetail.landingPages.map((landingPage, index) => 
                        <tr key={index}>
                          <td>
                            <p className="m-0">
                              {landingPage.title}
                            </p>
                          </td>
                          <td>
                              <p className="m-0 profile-info-value text-capitalize">
                              {landingPage.url}
                              </p>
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

export default LandingPage
