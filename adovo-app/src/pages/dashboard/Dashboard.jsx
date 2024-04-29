import React from "react";

import WelcomeMessage from "./AdminMsg/WelcomeMessage";

import ChartActivity from "./Chart/ChartActivity";
import ClickStat from "./StatBox/ClickStat";
import ConversionStat from "./StatBox/ConversionStat";
import RevenueStat from "./StatBox/RevenueStat";
import BalanceStat from "./StatBox/BalanceStat";

import ShortcutBox from "./ShortcutBox/ShortcutBox";
import TopAffiliate from "./TopAffiliate/TopAffiliate";
import RecentActivity from "./RecentActivity/RecentActivity";

import LatestConversion from "./LatestConversion/LatestConversion";

import {StatBox} from "./StatBox/StatBoxStyle";
import PageLayout from "../../components/Layout/PageLayout/PageLayout";

const Dashboard  = () => {
    return (
        <PageLayout>
            
            <div className="row mb-3 pb-1">
                <WelcomeMessage />
            </div>
            
            <StatBox className="row m-0">
                <ClickStat />
                <ConversionStat />
                <RevenueStat />
                <BalanceStat />
            </StatBox>

            <div className="row m-0">
                <ChartActivity/>
                <ShortcutBox />
                <TopAffiliate />
                <RecentActivity />
            </div>

            <div className="row m-0">
                <LatestConversion />
            </div>
        </PageLayout>
    );
}

export default Dashboard;