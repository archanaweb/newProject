import React from 'react';
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import { ReportWrapper } from "../click/ClickTransactionsStyle";

import TopFilter from './filter/top-filter';
import ActionFilter from './filter/action-filter';
import ConversionTable from './table/conversion-table';

function ClickTransactions() {
    return (
        <PageLayout>
            <ReportWrapper className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <ActionFilter show={true}/>
                            <ConversionTable type="conversion" hiddenColumns={[]}/>
                        </div>
                    </div>
                </div>
            </ReportWrapper>
        </PageLayout>
    )
}

export default ClickTransactions
