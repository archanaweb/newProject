import React from 'react';
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import { ReportWrapper } from "./advertiser-sent-logs-style";
import AdvertiserSentLogsTable from './table/advertiser-sent-log-table';

import TopFilter from './filter/top-filter';

function AdvertiserSentLogs() {
    return (
        <PageLayout>
            <ReportWrapper className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <AdvertiserSentLogsTable />
                        </div>
                    </div>
                </div>
            </ReportWrapper>
        </PageLayout>
    )
} 

export default AdvertiserSentLogs;
