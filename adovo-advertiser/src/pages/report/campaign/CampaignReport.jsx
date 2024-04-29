import React from 'react';
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";

import TopFilter from "./filter/TopFilter";

import CampaignReportTable from './table/CampaignReportTable';

import { ReportWrapper } from "../campaign/CampaignReportStyle";

function CampaignReport() {
    return (
        <PageLayout>
            <ReportWrapper className="reportWrapper">
                <div className="row m-0">
                    <div className="col-lg-12 p-0">
                        <div className="card equalHeight-1 bg-shadow mb-4 list">
                            <div className="card-body p-0">
                                <div className="topFilter pt-3">
                                    <div className="row align-items-center m-0">
                                        <TopFilter />
                                    </div> 
                                </div>
                                <CampaignReportTable />
                            </div>
                        </div>
                    </div>
                </div>
            </ReportWrapper>    
        </PageLayout>
    )
}

export default CampaignReport
