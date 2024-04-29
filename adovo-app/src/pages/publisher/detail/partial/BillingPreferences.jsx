import React from 'react';

const BillingPreferences = ({publisherDetail}) => {
    return (
        <div className="card DetailCard equalHeight-1 bg-shadow mb-2 list">
        
            <div className="card-header bg-white height-92">
                <h4 className="card-title m-0 mb-2">Billing Preferences
            </h4>
            </div>

            <div className="card-body p-0">
                <div className="table-responsive">
                    <table className="table table-borderless table-centered table-nowrap"> 
                        <tbody>
                            <tr>
                                <td>
                                    <p className="m-0 key">Payment Method:</p>
                                </td>
                                <td>
                                    <p className="m-0 value">
                                        {publisherDetail.companyName}
                                    </p>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p className="m-0 key">Beneficiary Name:</p>
                                </td>
                                <td>
                                    <p className="m-0 value text-capitalize">
                                        {publisherDetail.companyName}
                                    </p>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p className="m-0 key">Bank Name:</p>
                                </td>
                                <td>
                                    <p className="m-0 value text-capitalize">
                                        {publisherDetail.companyName}
                                    </p>
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <p className="m-0 key">Routing / ABA / Swift Number:</p>
                                </td>
                                <td>
                                    <p className="m-0 value text-capitalize">
                                        {publisherDetail.routingABASwiftNumber}
                                    </p>
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <p className="m-0 key">Account Number:</p>
                                </td>
                                <td>
                                    <p className="m-0 value text-capitalize">
                                        {publisherDetail.accountNumber}
                                    </p>
                                </td>
                            </tr>
                                        
                        </tbody>
                    </table>
                </div>
                
            </div>
        </div>
    )
}

export default BillingPreferences
