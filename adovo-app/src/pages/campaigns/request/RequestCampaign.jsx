import React from 'react';
import TopFilter from "./filter/TopFilter";
import RequestCampaignTable from "./table/RequestCampaignTable";
import ApproveOrDclineConfirmationModal from "./filter/ApproveOrDclineConfirmationModal";
import {Campaigns} from "./RequestCampaignStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";


const RequestCampaign  = () => {

    return (
        <PageLayout>
            <Campaigns className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <ApproveOrDclineConfirmationModal />
                            <TopFilter />
                            <RequestCampaignTable />
                        </div>
                    </div>
                </div>
            </Campaigns>
        </PageLayout>
    );
}

export default RequestCampaign;