import React from "react";

import PageLayout from "../../components/Layout/PageLayout/PageLayout";
import GoalTable from "./table/GoalTable";
import {Campaigns} from "./ListGlobalGoalStyle";
import TopFilter from "./table/TopFilter";

const ListGlobalGoal  = () => {
    return (
        <PageLayout>
            <Campaigns className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <GoalTable />
                        </div>
                    </div>
                </div>
            </Campaigns>
        </PageLayout>
    );
}

export default ListGlobalGoal;