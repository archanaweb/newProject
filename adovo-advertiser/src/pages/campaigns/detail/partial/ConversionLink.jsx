import React, {useState, useEffect} from 'react';

import { BASE_CLICK_URL } from '../../../../constants/constants';

const ConversionLink = ({campaignDetail}) => {
    const conversionUrl = `${BASE_CLICK_URL}/conversion-by-click?click_id={click_id}`;
    const [link, setLink] = useState(conversionUrl);    

    const [showPassMacros, setShowPassMacros] = useState(false);
    const [advParam1, setadvParam1] = useState('');
    const [advParam2, setadvParam2] = useState('');
    const [advParam3, setadvParam3] = useState('');
    const [advParam4, setadvParam4] = useState('');

    const [showOrderId, setShowOrderId] = useState(false);
    const [advOrderId, setadvOrderId] = useState('');    
    
    useEffect(() => {
        let queryString = '';
        if(!showPassMacros) {
            setadvParam1('');
            setadvParam2('');
            setadvParam3('');
            setadvParam4('');
        }
       
        if(!showOrderId) {
            setadvOrderId('');
        }
       
        if(advParam1 !== '') {
            queryString += `&adv_param1=${advParam1}`;
        }
        if(advParam2 !== '') {
            queryString += `&adv_param2=${advParam2}`;
        }
        if(advParam3 !== '') {
            queryString += `&adv_param3=${advParam3}`;
        }
        if(advParam4 !== '') {
            queryString += `&adv_param4=${advParam4}`;
        }
        if(advOrderId !== '') {
            queryString += `&adv_order_id=${advOrderId}`;
        }
        setLink(`${conversionUrl}${queryString}`);
        
    }, [
        showPassMacros, advParam1, advParam2, advParam3, advParam4,
        showOrderId, advOrderId,
    ]);

    return (
        <div className="card DetailCard equalHeight-1 bg-shadow mb-2 list">
        
            <div className="card-header bg-white height-92">
                <h4 className="card-title m-0 mb-2">Conversion Link</h4>
                <p className='postbackDesc'>The link that affiliates can use to promote the offer. Select the affiliate below and his personal link will be generated.</p>
            </div>

            <div className="card-body pt-2">
                
                <div className="row mt-2">
                    <div className="col-md-12"> 
                        <label className="fancy">Generated Pixel</label>
                        <div className="GeneratedUrl">
                            <p className="actionCopy m-0">
                                <span id="postback_url" className="actionId">
                                    {link}
                                </span>
                                <span className="actionIcon" data-toggle="tooltip" data-placement="top" data-original-title="Copy">
                                <i className="icofont-copy"></i>
                                </span>
                            </p>
                        </div>   
                        <div className="row mb-1"> 

                            <div className="col-md-4">
                                <div className="form-check form-check-inline">
                                <input className="form-check-input" type="checkbox" id="PassMacros" value={showPassMacros} onClick={() => setShowPassMacros(!showPassMacros)}/>
                                <label className="form-check-label fancy" htmlFor="PassMacros">Pass Macros</label>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="checkbox" id="OrderId" value={showOrderId} onClick={() => setShowOrderId(!showOrderId)} />
                                    <label className="form-check-label fancy" htmlFor="OrderId">Order ID</label>
                                </div>
                            </div>
                                                     
                        </div> 
                        {showPassMacros?
                        <div className="row mb-1"> 

                            <div className="col-md-6">
                                <div className="mb-1">
                                    <label className="fancy mb-1">Advertiser Param 1</label>
                                    <input className="form-control" type="text" name="advParam1" value={advParam1} onChange={e => setadvParam1(e.target.value)}/>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="mb-1">
                                    <label className="fancy mb-1">Advertiser Param 2</label>
                                    <input className="form-control" type="text" name="advParam2" value={advParam2} onChange={e => setadvParam2(e.target.value)}/>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="mb-1">
                                    <label className="fancy mb-1">Advertiser Param 3</label>
                                    <input className="form-control" type="text" name="advParam3" value={advParam3} onChange={e => setadvParam3(e.target.value)}/>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="mb-1">
                                    <label className="fancy mb-1">Advertiser Param 4</label>
                                    <input className="form-control" type="text" name="advParam4" value={advParam4} onChange={e => setadvParam4(e.target.value)}/>
                                </div>
                            </div>

                        </div>
                        :null}
                        {showOrderId?
                        <div className="row mb-1"> 

                            <div className="col-md-12">
                                <div className="mb-1">
                                    <label className="fancy mb-1">Advertiser Order ID</label>
                                    <input className="form-control" type="text" name="advOrderId" value={advOrderId} onChange={e => setadvOrderId(e.target.value)}/>
                                </div>
                            </div>

                        </div>
                        : null}                        
                        
                    </div>

                </div>
                
            </div>
        </div>
    )
}

export default ConversionLink
