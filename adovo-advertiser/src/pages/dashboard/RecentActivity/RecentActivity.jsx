import React from "react";

import {AffiliateBox} from "./RecentActivityStyle";

const RecentActivity  = () => {
    return (

        <AffiliateBox className="col-lg-4 p-0">           
            <div className="card equalHeight-1 bg-shadow mb-14 activity-feed affiliate-info">
                <div className="card-body p-0">
                
                    <h5 className="card-title my-2 py-2 px-3">
                    <span>Recent Activity</span>
                    <select className="filterSelect">
                        <option value="">Recent</option>
                        <option value="">Saab</option>
                        <option value="">Mercedes</option>
                        <option value="">Audi</option>
                    </select>
                    </h5>
                    
                    <div className="fancyScroll maxHeight265">
                    
                    <li className="feed-item">
                        <div className="feed-item-list">
                        <p className="text-muted mb-1 font-size-13">Today<small className="d-inline-block ml-1">12:20 pm</small></p>
                        <p className="mb-0 font-size-13">Andrei Coman magna sed porta finibus, risus posted a new article: <span className="text-primary">Forget UX Rowland</span>
                        </p>
                        </div>
                    </li>

                    <li className="feed-item">
                        <div className="feed-item-list">
                        <p className="text-muted mb-1 font-size-13">Today<small className="d-inline-block ml-1">12:20 pm</small></p>
                        <p className="mb-0 font-size-13">Andrei Coman magna sed porta finibus, risus posted a new article: <span className="text-primary">Forget UX Rowland</span>
                        </p>
                        </div>
                    </li>

                    <li className="feed-item">
                        <div className="feed-item-list">
                        <p className="text-muted mb-1 font-size-13">Today<small className="d-inline-block ml-1">12:20 pm</small></p>
                        <p className="mb-0 font-size-13">Andrei Coman magna sed porta finibus, risus posted a new article: <span className="text-primary">Forget UX Rowland</span>
                        </p>
                        </div>
                    </li>

                    <li className="feed-item">
                        <div className="feed-item-list">
                        <p className="text-muted mb-1 font-size-13">Today<small className="d-inline-block ml-1">12:20 pm</small></p>
                        <p className="mb-0 font-size-13">Andrei Coman magna sed porta finibus, risus posted a new article: <span className="text-primary">Forget UX Rowland</span>
                        </p>
                        </div>
                    </li>

                    <li className="feed-item">
                        <div className="feed-item-list">
                        <p className="text-muted mb-1 font-size-13">Today<small className="d-inline-block ml-1">12:20 pm</small></p>
                        <p className="mb-0 font-size-13">Andrei Coman magna sed porta finibus, risus posted a new article: <span className="text-primary">Forget UX Rowland</span>
                        </p>
                        </div>
                    </li>

                    <li className="feed-item">
                        <div className="feed-item-list">
                        <p className="text-muted mb-1 font-size-13">Today<small className="d-inline-block ml-1">12:20 pm</small></p>
                        <p className="mb-0 font-size-13">Andrei Coman magna sed porta finibus, risus posted a new article: <span className="text-primary">Forget UX Rowland</span>
                        </p>
                        </div>
                    </li>

                    </div>    
                    
                </div>
            </div>            
        </AffiliateBox>        
    );
}

export default RecentActivity;