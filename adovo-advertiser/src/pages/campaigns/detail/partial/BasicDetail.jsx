import React, {useState} from 'react';
import { useDispatch } from 'react-redux';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import RequestCampaignPopup from "./RequestCampaignPopup";
import { showModal } from "../../../../redux/reducers/ui/modalSlice";

const BasicDetail = ({campaignDetail}) => {     
    
    const [showRequestModal, setShowRequestModal] = useState(false);
    const dispatch = useDispatch();

    const openRequestModal = () => {
        setShowRequestModal(true);       
        dispatch(showModal());
    }

    return (
        <div className="card offerDetailCard equalHeight-1 bg-shadow mb-2 list">
            <div className="card-header bg-white height-92">
                <div className="row">
                    <div className="col-md-12">
                        <div className="row">
                        <div className="col-12"> 
                            <div className="editWrap">
                                {(campaignDetail.privacy === 'RequiredApproval' && campaignDetail.campaignRequestStatus === null) &&
                                <button className="btn-simple" onClick={() => openRequestModal()}>
                                    Request Offer
                                </button> 
                                }                               
                                <a href={campaignDetail.previewUrl} target="_blank" rel="noreferrer">
                                    <i className="las la-eye"></i>
                                </a>  
                                {showRequestModal && (<RequestCampaignPopup campaignId={campaignDetail.id}/>)}                                                             
                            </div>

                            <div className="logo d-inline mr-2">
                                <img className="rounded border" src="data:image/png;base64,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9scoENwFWg3b/j627dYJ4H8GrrSOv9YE5j5Jb3S0yBEwsA1cXHc0eQ+43AGGnnTJkBzJT1MoFoH3M/qmPDB4C/Stub2193H6AGSpq+Ub4OAQGCtR9rrHu3u7e/v3TLu/HyyncosiM8ouAAAPnGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNC40LjAtRXhpdjIiPgogPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgeG1sbnM6aXB0Y0V4dD0iaHR0cDovL2lwdGMub3JnL3N0ZC9JcHRjNHhtcEV4dC8yMDA4LTAyLTI5LyIKICAgIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIgogICAgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIKICAgIHhtbG5zOnBsdXM9Imh0dHA6Ly9ucy51c2VwbHVzLm9yZy9sZGYveG1wLzEuMC8iCiAgICB4bWxuczpHSU1QPSJodHRwOi8vd3d3LmdpbXAub3JnL3htcC8iCiAgICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iCiAgICB4bWxuczp0aWZmPSJodHRwOi8vbnMuYWRvYmUuY29tL3RpZmYvMS4wLyIKICAgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIKICAgeG1wTU06RG9jdW1lbnRJRD0iZ2ltcDpkb2NpZDpnaW1wOjdiYWZkOGQwLWM3NWUtNGZlZC1iNTQ1LTNkOTQxOGNhMGU4ZSIKICAgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDoyOTkxNDA5Ni02OTA2LTQxZjUtYTBhMS0zY2JiMzVjMTg4N2EiCiAgIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo2MzExMDA2NS0yMmNlLTQ1NDYtYmI4ZC04MDYzMjBhMzAyNjkiCiAgIEdJTVA6QVBJPSIyLjAiCiAgIEdJTVA6UGxhdGZvcm09IldpbmRvd3MiCiAgIEdJTVA6VGltZVN0YW1wPSIxNjQzODkyMTYzNDk0MTczIgogICBHSU1QOlZlcnNpb249IjIuMTAuMjIiCiAgIGRjOkZvcm1hdD0iaW1hZ2UvcG5nIgogICB0aWZmOk9yaWVudGF0aW9uPSIxIgogICB4bXA6Q3JlYXRvclRvb2w9IkdJTVAgMi4xMCI+CiAgIDxpcHRjRXh0OkxvY2F0aW9uQ3JlYXRlZD4KICAgIDxyZGY6QmFnLz4KICAgPC9pcHRjRXh0OkxvY2F0aW9uQ3JlYXRlZD4KICAgPGlwdGNFeHQ6TG9jYXRpb25TaG93bj4KICAgIDxyZGY6QmFnLz4KICAgPC9pcHRjRXh0OkxvY2F0aW9uU2hvd24+CiAgIDxpcHRjRXh0OkFydHdvcmtPck9iamVjdD4KICAgIDxyZGY6QmFnLz4KICAgPC9pcHRjRXh0OkFydHdvcmtPck9iamVjdD4KICAgPGlwdGNFeHQ6UmVnaXN0cnlJZD4KICAgIDxyZGY6QmFnLz4KICAgPC9pcHRjRXh0OlJlZ2lzdHJ5SWQ+CiAgIDx4bXBNTTpIaXN0b3J5PgogICAgPHJkZjpTZXE+CiAgICAgPHJkZjpsaQogICAgICBzdEV2dDphY3Rpb249InNhdmVkIgogICAgICBzdEV2dDpjaGFuZ2VkPSIvIgogICAgICBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjliMjQwOWFkLWNkZmMtNGJhMS1hZmUzLTZmMmFiZjIwODgxMCIKICAgICAgc3RFdnQ6c29mdHdhcmVBZ2VudD0iR2ltcCAyLjEwIChXaW5kb3dzKSIKICAgICAgc3RFdnQ6d2hlbj0iMjAyMi0wMi0wM1QxODoxMjo0MyIvPgogICAgPC9yZGY6U2VxPgogICA8L3htcE1NOkhpc3Rvcnk+CiAgIDxwbHVzOkltYWdlU3VwcGxpZXI+CiAgICA8cmRmOlNlcS8+CiAgIDwvcGx1czpJbWFnZVN1cHBsaWVyPgogICA8cGx1czpJbWFnZUNyZWF0b3I+CiAgICA8cmRmOlNlcS8+CiAgIDwvcGx1czpJbWFnZUNyZWF0b3I+CiAgIDxwbHVzOkNvcHlyaWdodE93bmVyPgogICAgPHJkZjpTZXEvPgogICA8L3BsdXM6Q29weXJpZ2h0T3duZXI+CiAgIDxwbHVzOkxpY2Vuc29yPgogICAgPHJkZjpTZXEvPgogICA8L3BsdXM6TGljZW5zb3I+CiAgPC9yZGY6RGVzY3JpcHRpb24+CiA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgCjw/eHBhY2tldCBlbmQ9InciPz6GY5geAAAATlBMVEX////g4OAyMjJlZmbu7u7l5eXn5+clJSUsLCwfHx8WFhaZmZm9vb1fX19jY2NbW1upqqqUlJQAAAALCwtVVVW8vLyQkJDPz8+io6NNTk5FPz3kAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH5gIDDCorrnFivQAAAdFJREFUeNrt21dygzAUhWEX5IILwcZt/xvNQ5oLRRHcQvKfFXxzNNIVMEyyIJvLJD7ZVDThevZjeatKP5ZdsfFjmRelH8s8thkNS2wzKpbIZnQscc0oWaKa0bLEYNQsEcukZ+luRtHS2YympasZVUtHM7qW9maULa3NaFvamlG3tGD0Lc3LZGBpbMbC0tSMiaWhGRtLfTNGltpmrCx1zZhZapqxs7xiDC0vy2RpeW7G1PLUjK3lsRljy0Mz1pb7Zswtd83YW36acWD5xniwfC2TC8tnMz4sH82Iv9+tiqjczuKWaVhEJmTilvhgwYIFCxYsWLBgwYIFC5Y/YVn0SxjSUu37ZHcNA1qOqz5Zl0Na8lmfLLFgMbN42ke3ok+qQc8XT+cusxELFixYhCxCP1IkWcqNRE5Js/G4FEh+TrKsZwJJvEthwTJWS74SyLDPAcxGLFiwYOHuPfTVu9Vy2grkdEmyHNYCOXL3xoLFyuJpT29FknbWTR3NAOY0FixYsPzfd/CHXCAH7t5YsFhZPH3L8vSNz9O5y2zEggULFl3LQiRpMyDu5/RfZn8d/bdy7nVYxmrxtI+qnUCKtPPF07nLbMSCBQsWLFiwYOm0BC/J3gGOq8T5skK3+gAAAABJRU5ErkJggg==
" width="64" height="64" alt=''/> 
                                
                            </div>
                            <h4 className="card-title m-0 d-inline">
                                <span className="offerTitle">{campaignDetail.title}</span>
                            </h4>
                            
                        </div>
                        </div>
                    </div>
                    
                </div>
            </div>

            <div className="card-body p-0">
                <div className="fancyScroll maxHeight265">
                    
                    <div className="table-responsive">
                    <table className="table table-borderless table-centered table-nowrap">    
                                 
                        <tbody>
                        <tr>
                            <td>
                                <p className="m-0 profile-info-name">Offer Id:</p>
                            </td>
                            <td>
                                <p className="m-0 profile-info-value text-capitalize">
                                {campaignDetail.id}
                                </p>
                            </td>
                        </tr>
                       
                        <tr>
                            <td>
                                <p className="m-0 profile-info-name">Click Session:</p>
                            </td>
                            <td>
                                <p className="m-0 profile-info-value text-capitalize">
                                   {campaignDetail.clickSessionLifeSpan}
                                </p>
                            </td>
                        </tr>
                        
                        </tbody>
                    </table>
                    </div>

                    <div className="description-tabs">
                    
                        <Tabs>
                            <TabList>
                                <Tab>English</Tab>
                                <Tab>Spanish</Tab>
                                <Tab>Russian</Tab>
                                <Tab>Georgian</Tab>
                                <Tab>Vietnamese</Tab>
                                <Tab>Malay</Tab>                                
                            </TabList>

                            <TabPanel>      
                                {campaignDetail.description? campaignDetail.description.english : ''}    
                            </TabPanel>
                            <TabPanel>
                                {campaignDetail.description? campaignDetail.description.spanish : ''}
                            </TabPanel>
                            <TabPanel>
                                {campaignDetail.description? campaignDetail.description.russian : ''}
                            </TabPanel>
                            <TabPanel>
                                {campaignDetail.description? campaignDetail.description.georgian : ''}
                            </TabPanel>
                            <TabPanel>
                                {campaignDetail.description? campaignDetail.description.vietnamese : ''}
                            </TabPanel>
                            <TabPanel>
                                {campaignDetail.description? campaignDetail.description.malay : ''}
                            </TabPanel>                                                                      
                        </Tabs>
                    
                    </div>

                    <div className="table-responsive mb-4">
                    <table className="table table-borderless table-centered table-nowrap">    
                                  
                        <tbody>
                        <tr>
                            <td>
                                <p className="m-0 profile-info-name">Countries:</p>
                            </td>
                            <td>
                                <p className="m-0 profile-info-value text-capitalize">
                                    All countries
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p className="m-0 profile-info-name">Source:</p>
                            </td>
                            <td>
                                <p className="m-0 profile-info-value text-capitalize">
                                    {campaignDetail.trafficSources ? campaignDetail.trafficSources.join(', ') : ''}
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p className="m-0 profile-info-name">Privacy level:</p>
                            </td>
                            <td>
                            <p className="m-0 profile-info-value text-capitalize">
                                {campaignDetail.privacy}
                            </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p className="m-0 profile-info-name">Featured:</p>
                            </td>
                            <td>
                                <p className="m-0 profile-info-value text-capitalize">
                                    {campaignDetail.featured? 'Yes': 'No'}
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p className="m-0 profile-info-name">Expiry Date:</p>
                            </td>
                            <td>
                                <p className="m-0 profile-info-value text-capitalize">
                                    {campaignDetail.expiryDate}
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

export default BasicDetail
