import React from 'react';
import { useParams } from "react-router-dom";
import {Link} from 'react-router-dom';
import useManager from '../../../../hooks/useManager';

const PersonalDetail = ({advertiserDetail}) => {

    const getManager = useManager();
    const { id } = useParams();

    return (
        <div className="card DetailCard equalHeight-1 bg-shadow mb-2 list">
        
            <div className="card-header bg-white height-92">
                <div className="row">
                    <div className="col-md-12">
                        <div className="row">
                            <div className="col-12"> 
                                <div className="editWrap">
                                    <span className="mr-2">      
                                    <Link className="btn-link yellowLink" to={`/advertiser/add/${id}`}>
                                        <i className="las la-edit mr-2"></i>
                                        Edit
                                    </Link>
                                    </span>
                                </div>

                                <div className="logo d-inline mr-2">                                   
                                    <img className="rounded border" src="/img/avatar.jpg" width="64" height="64" />                                                                         
                                </div>
                                <h4 className="card-title m-0 d-inline">
                                    <span className="title">{advertiserDetail.contactPerson}</span>
                                </h4>                                
                            </div>
                        </div>
                    </div>             
                </div>
            </div>

            <div className="card-body p-0">
                <div className="fancyScroll maxHeight265">

                    <div className="row m-0">
                        <div className="col-md-12 pb-2 pt-3">

                            <a className="d-inline-block btn-link mr-2 mb-2" href="#">
                                <i className="las la-chart-pie mr-2"></i>Report
                            </a>
                            <a className="d-inline-block btn-link mr-2 mb-2" href="#">
                                <i className="las la-mouse-pointer mr-2"></i>Click
                            </a>
                            <a className="d-inline-block btn-link mr-2 mb-2" href="#">
                                <i className="las la-bullhorn mr-2"></i>Conversions
                            </a>
                            <a className="d-inline-block btn-link mr-2 mb-2" href="#">
                                <i className="las la-sign-in-alt mr-2"></i>Login As
                            </a>

                        </div>
                    </div>
                    
                    <div className="table-responsive">
                        <table className="table table-borderless table-centered table-nowrap">    
                                     
                            <tbody> 

                                <tr>
                                    <td colSpan="2">
                                    <p className="m-0"><strong>Personal:</strong></p>
                                    </td>
                                </tr> 
                                <tr>                    
                                    <td className='keyCol'>
                                        <p className="m-0 key">Company:</p>
                                    </td>
                                    <td>
                                        <p className="m-0 value text-capitalize">                      
                                            {advertiserDetail.contactPerson}
                                        </p>
                                    </td>
                                </tr>

                                <tr>                    
                                    <td className='keyCol'>
                                        <p className="m-0 key">Email:</p>
                                    </td>
                                    <td>
                                        <p className="m-0 value text-capitalize">                      
                                            {advertiserDetail.email}
                                        </p>
                                    </td>
                                </tr>

                                <tr>                    
                                    <td className='keyCol'>
                                        <p className="m-0 key">Telephone:</p>
                                    </td>
                                    <td>
                                        <p className="m-0 value text-capitalize">                      
                                            {advertiserDetail.tel}
                                        </p>
                                    </td>
                                </tr>

                                <tr>                    
                                    <td className='keyCol'>
                                        <p className="m-0 key">Skype:</p>
                                    </td>
                                    <td>
                                        <p className="m-0 value text-capitalize">                      
                                            {advertiserDetail.skype}
                                        </p>
                                    </td>
                                </tr>

                                <tr>                    
                                    <td className='keyCol'>
                                        <p className="m-0 key">Manager:</p>
                                    </td>
                                    <td>
                                        <p className="m-0 value text-capitalize">
                                            {getManager(advertiserDetail.manager)}                      
                                        </p>
                                    </td>
                                </tr>

                                <tr>                    
                                    <td className='keyCol'>
                                        <p className="m-0 key">Address:</p>
                                    </td>
                                    <td>
                                        <p className="m-0 value text-capitalize">                      
                                        {advertiserDetail.street}, {advertiserDetail.city}, {advertiserDetail.country} - {advertiserDetail.zipcode} 
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>
                
            </div>
        </div>
    )
}

export default PersonalDetail
