import React from "react";

import CampaignTable from "./table/CampaignTable";
import TopFilter from "./filter/TopFilter";
import ActionFilter from "./filter/ActionFilter";
import {Campaigns} from "./ManageCampaignStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";


const ListCampaign  = () => {
    return (
        <PageLayout>
            <Campaigns className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <ActionFilter />
                            <CampaignTable type="REQUESTED"/>
                        </div>
                    </div>
                </div>
            </Campaigns>
        </PageLayout>
    );
}

export default ListCampaign;