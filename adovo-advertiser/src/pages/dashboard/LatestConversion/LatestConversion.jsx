import React from "react";

import {LatestConversionBox} from "./LatestConversionStyle";

const LatestConversion  = () => {
    return (       

        <LatestConversionBox className="col-lg-12 p-0">
            <div className="card equalHeight-1 bg-shadow mb-14 topAffiliate">
                <div className="card-body p-0">
                    <h5 className="card-title my-2 py-2 px-3">Latest Conversion</h5>
        
                    <div className="fancyScroll maxHeight265">
                    
                        <div className="table-responsive">
                        <table className="table table-borderless table-centered table-nowrap">
        
                            <thead>
                            <tr>
                                <th>Offer</th>
                                <th>Advertiser</th>
                                <th>Affiliate</th>
                                <th>IP</th>
                                <th>Status</th>
                            </tr>
                            </thead>
                            
                            <tbody>
                            <tr>
                                <td>                          
                                <a href="#">#1 Car Mg - Mexico - CPL</a>
                                </td>
                                <td>
                                #1 Michelle Licona
                                </td>
                                <td>
                                #3 nitin nitin
                                </td>
                                <td className="">
                                50.80.180.233 
                                </td>
                                <td className="">
                                <span className="text-success">Approved</span>
                                </td>
                            </tr>  
        
                            <tr>
                                <td>                          
                                <a href="#">#1 Car Mg - Mexico - CPL</a>
                                </td>
                                <td>
                                #1 Michelle Licona
                                </td>
                                <td>
                                #3 nitin nitin
                                </td>
                                <td className="">
                                50.80.180.233 
                                </td>
                                <td className="">
                                <span className="text-success">Approved</span>
                                </td>
                            </tr>                                          
                            
                            </tbody>
                            
                        </table>
                        </div>
        
                    </div>
                </div>
            </div>
        </LatestConversionBox>       
    );
}

export default LatestConversion;