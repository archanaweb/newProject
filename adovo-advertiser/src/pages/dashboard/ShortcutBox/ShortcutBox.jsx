import React from "react";

import {Shortcut} from "./ShortcutBoxStyle";

const ShortcutBox  = () => {
    return (

        <Shortcut className="col-lg-4 pl-0">           
            <div className="card equalHeight-1 bg-shadow mb-14 affiliate-info">
                <div className="card-body p-0">
                    <h5 className="card-title my-2 px-3">Shortcut</h5>
                    
                    <div className="card-body">
    
                        <div className="row no-gutters align-items-center">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                                    Login as
                                </div> 
                            </div>                                
                        </div>             
        
                            <div className="row no-gutters align-items-center earning-info">
                                <div className="col inner">
        
                                    <div className="btn-group btn-group-toggle" data-toggle="buttons">
                                    <label className="btn btn-secondary active">
                                        <input type="radio" name="options" id="option1" /> Affiliate
                                    </label>
                                    <label className="btn btn-secondary">
                                        <input type="radio" name="options" id="option2" /> Advertiser
                                    </label>                                      
                                </div>
        
                                <form className="d-sm-inline-block form-inline navbar-search" method="get" action="#">
                                    
                                    <div className="input-group">
                                        <input type="text" name="UId" className="form-control border-0 small" placeholder="Enter ID" />
                                    </div>
                                </form>
        
                            </div>                                
                        </div>  
        
                        <div className="row no-gutters align-items-center">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                                    Search
                                </div> 
                            </div>                                
                        </div>                          
        
                        <div className="row no-gutters align-items-center earning-info">
                            <div id="searchOffAff" className="col inner">
                                <div className="btn-group btn-group-toggle" data-toggle="buttons">
                                    <label className="btn btn-secondary active">
                                        <input type="radio" name="check_Aff_offer" id="O_Search" value="1" /> Offer
                                    </label>
                                    <label className="btn btn-secondary">
                                        <input type="radio" name="check_Aff_offer" id="A_Search" value="2" /> Affiliate
                                    </label>                             
                                </div>
        
                                <form className="d-sm-inline-block form-inline navbar-search" method="get" action="#">
                                    <input type="hidden" name="AOType" id="AOType" value="" />
                                    <div className="input-group">
                                        <input type="text" name="SearchId" className="form-control border-0 small" placeholder="Enter ID" />
                                    </div>
                                </form>
        
                            </div>                                
                        </div>  
        
                        <div className="row no-gutters align-items-center">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase mb-2">
                                    Action
                                </div> 
                            </div>                                
                        </div>                        
        
                        <div className="row no-gutters align-items-center mb-2">
                            <div className="d-flex">
                                <a className="btn-link mr-2" href="#">
                                <i className="ti-plus font-size-10"></i>  Add Offer
                                </a>
                                <a className="btn-link mr-2" href="#">
                                <i className="ti-plus font-size-10"></i>  Add Affiliate                          
                                </a> 
                            </div>                          
                        </div>
        
                        <div className="row no-gutters align-items-center">
                            <div className="d-flex">
                                <a className="btn-link" href="#">
                                <i className="ti-plus font-size-10"></i>  Add Advertiser
                                </a>  
                            </div>                                  
                        </div>
        
                        <div className="row no-gutters align-items-center my-2">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase report">
                                    Report
                                </div> 
                            </div>                                
                        </div>                        
        
                        <div className="row no-gutters align-items-center">
                            <div className="d-flex">
                                <a className="btn-link mr-2" href="#">
                                    Conversions 
                                    <i className="ti-arrow-right font-size-8"></i>
                                </a>
                                <a className="btn-link mr-2" href="#">
                                    clicks  
                                    <i className="ti-arrow-right font-size-8"></i>
                                </a>
                                <a className="btn-link" href="#">
                                    Publisher 
                                    <i className="ti-arrow-right font-size-8"></i>
                                </a>   
                            </div>                                
                        </div>
        
                    </div>
                    
                </div>
            </div>            
        </Shortcut>        
    );
}

export default ShortcutBox;