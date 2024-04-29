import React from 'react';
import TopFilter from './filter/TopFilter';
import ActionFilter from './filter/ActionFilter';
import ManagerTable from './table/ManagerTable';

import PageLayout from "../../../components/Layout/PageLayout/PageLayout";

import {ManagerList} from './ManagerStyle';

function Managers() {
    return (
        <PageLayout>
            <ManagerList className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <ActionFilter />
                            <ManagerTable />
                        </div>
                    </div>
                </div>
            </ManagerList>
        </PageLayout>
    )
}

export default Managers
