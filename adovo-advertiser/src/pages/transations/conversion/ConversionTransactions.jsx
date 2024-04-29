import React from 'react';
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import { ReportWrapper } from "./ConversionTransactionsStyle";

import TopFilter from './filter/TopFilter';
import ActionFilter from './filter/ActionFilter';
import ConversionTable from './table/ConversionTable';

function ConversionTransactions() {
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

export default ConversionTransactions
