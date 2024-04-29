import React from "react";
import PageLayout from "../../components/Layout/PageLayout/PageLayout";

import ChartActivity from "./Chart/ChartActivity";
import ClickStat from "./StatBox/ClickStat";
import ConversionStat from "./StatBox/ConversionStat";
import RevenueStat from "./StatBox/RevenueStat";
import BalanceStat from "./StatBox/BalanceStat";
import TopAffiliate from "./TopAffiliate/TopAffiliate";
import RecentActivity from "./RecentActivity/RecentActivity";
import {StatBox} from "./StatBox/StatBoxStyle";



const Dashboard  = () => {
    return (
        <PageLayout>
            <StatBox className="row m-0">
                <ClickStat />
                <ConversionStat />
                <RevenueStat />
                <BalanceStat />
            </StatBox>

            <div className="row m-0">
                <ChartActivity/>
                <TopAffiliate />
                <RecentActivity />
            </div>

        </PageLayout>
    );
}

export default Dashboard;