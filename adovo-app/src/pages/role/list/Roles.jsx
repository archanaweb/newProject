import React from 'react';

import ActionFilter from "./filter/ActionFilter";
import RoleTable from './table/RoleTable';
import {RoleList} from "./RoleStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";

function Roles() {
    return (
        <PageLayout>
            <RoleList className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0"> 
                            <ActionFilter />
                            <RoleTable />
                        </div>
                    </div>
                </div>
            </RoleList>
        </PageLayout>
    )
}

export default Roles
