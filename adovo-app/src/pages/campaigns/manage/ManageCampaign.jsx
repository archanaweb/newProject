import React from "react";

import TopFilter from "./filter/TopFilter";
import ActionFilter from "./filter/ActionFilter";
import CampaignTable from "./table/CampaignTable";

import {Campaigns} from "./ManageCampaignStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import PageHeader from "../../../components/Layout/PageLayout/PageHeader/PageHeader";


const ManageCampaign  = () => {
    return (
        <PageLayout>
            <PageHeader title='Campaign' />
            <Campaigns className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow list list_box">
                        <div className="card-body p-2 py-3 main-content">
                            <TopFilter />
                            {/* <ActionFilter /> */}
                            <CampaignTable />
                        </div>
                    </div>
                </div>
            </Campaigns>
        </PageLayout>
    );
}

export default ManageCampaign;