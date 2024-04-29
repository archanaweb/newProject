import React from "react";
import TopFilter from "./filter/TopFilter";
import ActionFilter from "./filter/ActionFilter";
import AdvertiserTable from "./table/AdvertiserTable";

import {AdvertiserList} from "./AdvertiserStyle";
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";

const Advertisers  = () => {
    return (
        <PageLayout>
            <AdvertiserList className="row m-0">
                <div className="col-lg-12 p-0">
                    <div className="card equalHeight-1 bg-shadow mb-4 list">
                        <div className="card-body p-0">
                            <TopFilter />
                            <ActionFilter />
                            <AdvertiserTable />
                        </div>
                    </div>
                </div>
            </AdvertiserList>
        </PageLayout>
    );
}

export default Advertisers;