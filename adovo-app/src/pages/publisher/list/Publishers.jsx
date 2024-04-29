import React from "react";

import TopFilter from "./filter/TopFilter";
import ActionFilter from "./filter/ActionFilter";
import PublisherTable from "./table/PublisherTable";
import {PublisherList} from "./PublishersStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";

const Publishers  = () => {
    return (
        <PageLayout>
            <PublisherList className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <ActionFilter />
                            <PublisherTable />
                        </div>
                    </div>
                </div>
            </PublisherList>
        </PageLayout>
    );
}

export default Publishers;