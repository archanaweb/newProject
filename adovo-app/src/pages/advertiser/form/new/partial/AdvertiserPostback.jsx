import React from 'react'

const Postback = () => {
    return (
        <div className="rounded px-4">
            <h4 className="mb-4">Postback1</h4>

            <div className="row">
                <div className="col-md-12 mb-2">
                    <label className="fancy">Postback Type</label>
                    <select name="advertiser" className="form-control" required="">
                        <option value="">Please select</option>
                        <option value="1">Global</option>
                        <option value="2">S2S</option>
                    </select> 
                </div>                                       
                

                <div className="col-md-12 mb-2">
                    <label className="fancy">Generated Pixel</label>
                    <textarea className="form-control"></textarea>
                </div>

                <div className="col-md-12">

                    <div className="row mb-1"> 

                        <div className="col-md-3">
                            <div className="form-check form-check-inline w-100">
                            <input className="form-check-input" type="checkbox" id="AddAdvertiserParam" value="1" />
                            <label className="form-check-label fancy" htmlFor="AddAdvertiserParam">Pass Macros</label>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="form-check form-check-inline w-100">
                            <input className="form-check-input" type="checkbox" id="AddAdvertiserOrderID" value="1" /> 
                            <label className="form-check-label fancy" htmlFor="AddAdvertiserOrderID">Order ID</label>
                            </div>
                        </div>
                        
                    </div>

                    <div id="AddAdvertiserParamDiv" className="row mb-1"> 
                        <div className="col-md-3"> 
                            <label className="fancy">Advertiser Param 1</label>
                            <input type="text" className="form-control" name="adv_param1" id="adv_param1" />
                        </div>                       
                        <div className="col-md-3"> 
                            <label className="fancy">Advertiser Param 2</label>
                            <input type="text" className="form-control" name="adv_param2" id="adv_param2" />
                        </div>
                        <div className="col-md-3"> 
                            <label className="fancy">Advertiser Param 3</label>
                            <input type="text" className="form-control" name="adv_param3" id="adv_param3" />
                        </div>
                        <div className="col-md-3"> 
                            <label className="fancy">Advertiser Param 4</label>
                            <input type="text" className="form-control" name="adv_param4" id="adv_param4" />
                        </div>
                    </div>

                    <div id="AddAdvertiserOrderIDDiv" className="row mb-1"> 
                        <div className="col-md-12"> 
                            <label className="fancy">Advertiser Order ID</label>
                            <input type="text" className="form-control" name="adv_order_id" id="adv_order_id" />
                        </div>
                    </div>

                </div>

            </div>
                        
        </div> 
    )
}

export default Postback;
 