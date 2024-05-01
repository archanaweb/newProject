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
import Crate from "./StatBox/Crate";
import ProfitStat from "./StatBox/ProfitStat";
import RoiStat from "./StatBox/Roi";

const Dashboard  = () => {
    return (
        <PageLayout>
            
            {/* <div className="row mb-3 pb-1">
                <WelcomeMessage />
            </div> */}

            <div className="topCards shadow-sm bg-white mb-3 pt-2">
                <h2 className="mainHeading h6 p-2 text-uppercase text-primary">Network Summary</h2>
                <div className="row p-2">
            <div className="col-md-12">
                <StatBox className="row m-0">
                    <ClickStat />
                    <ConversionStat />
                    <RevenueStat />
                    <BalanceStat />
                </StatBox>
                <StatBox className="row m-0">
                    <Crate />
                    <ProfitStat />
                    <RoiStat />
                <div className="p-2 h-100 col-xl-3 col-md-6 statsCard pl-0 pr-0 bg-primary text-white balanceData">
                    <h3 className="h6">Balance</h3>
                    <div className="d-flex justify-content-start">
                        <div className="mr-3">
                            {/* <p className="mb-1">Approved</p> */}
                            <ul>
                                <li>
                                    <p className="mb-0 mr-2"><b>USD</b></p>
                                    <span>112.0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>BRL</b></p>
                                    <span>0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>COP</b></p>
                                    <span>0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>MXN</b></p>
                                    <span>0</span>
                                </li>
                            </ul>
                        </div>
                        <div className="mr-3">
                            <ul>
                                <li>
                                    <p className="mb-0 mr-2"><b>EUR</b></p>
                                    <span>112.0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>JPY</b></p>
                                    <span>0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>GBP</b></p>
                                    <span>0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>AUD</b></p>
                                    <span>0</span>
                                </li>
                            </ul>
                        </div>
                        <div className="mr-3">
                            <ul>
                                <li>
                                    <p className="mb-0 mr-2"><b>CAD</b></p>
                                    <span>112.0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>CHF</b></p>
                                    <span>0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>CNH</b></p>
                                    <span>0</span>
                                </li>
                                <li>
                                    <p className="mb-0 mr-2"><b>HKD</b></p>
                                    <span>0</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                </StatBox>
            </div>
            <div className="col-md-4">
              

            </div>
            </div>
            </div>
            
            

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