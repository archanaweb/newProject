import React from 'react';
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import { ReportWrapper } from "../click/ClickTransactionsStyle";

import TopFilter from './filter/TopFilter';
import ActionFilter from './filter/ActionFilter';
import ClickTable from './table/ClickTable';

function ClickTransactions() {
    return (
        <PageLayout>
            <ReportWrapper className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <ActionFilter show={false}/>
                            <ClickTable type="click" hiddenColumns={['status']}/>
                        </div>
                    </div>
                </div>
            </ReportWrapper>
        </PageLayout>
    )
}

export default ClickTransactions
