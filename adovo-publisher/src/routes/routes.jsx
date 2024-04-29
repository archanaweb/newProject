import React from 'react';
import {HashRouter, Routes, Route} from "react-router-dom";

import PrivateRoute from '../components/Route/PrivateRoute';
import Layout from '../components/Layout/Layout';
import LoginPage from '../pages/auth/LoginPage';

import Dashboard from "../pages/dashboard/Dashboard";
import AllCampaigns from "../pages/campaigns/manage/AllCampaigns";
import ApprovedCampaigns from "../pages/campaigns/manage/ApprovedCampaigns";
import RequestedCampaigns from "../pages/campaigns/manage/RequestedCampaigns";
import DeclinedCampaigns from "../pages/campaigns/manage/DeclinedCampaigns";
import CampaignDetail from '../pages/campaigns/detail/CampaignDetail';

import ClickTransactions from '../pages/transations/click/ClickTransactions';
import ConversionTransactions from '../pages/transations/conversion/ConversionTransactions';

import CampaignReport from '../pages/report/campaign/CampaignReport';
import MonthlyReport from '../pages/report/monthly/MonthlyReport';
import DailyReport from '../pages/report/daily/DailyReport';

export default function TrakleadRoutes() {
    return (
      <HashRouter>
          <Routes>
                <Route path='/' element={<PrivateRoute />}>
                    <Route path='/' element={<Layout />}>
                        <Route index element={<Dashboard />}/>                         
                        <Route path='campaign/all/' element={<AllCampaigns />}/>
                        <Route path='campaign/approved/' element={<ApprovedCampaigns />}/>
                        <Route path='campaign/requested/' element={<RequestedCampaigns />}/>
                        <Route path='campaign/declined/' element={<DeclinedCampaigns />}/>
                        <Route path='campaign/detail/:id' element={<CampaignDetail />}/>

                        <Route path='transactions/click' element={<ClickTransactions />}/>
                        <Route path='transactions/Conversions' element={<ConversionTransactions />}/>

                        <Route path='report/campaign' element={<CampaignReport />}/>
                        <Route path='report/monthly' element={<MonthlyReport />}/>
                        <Route path='report/daily' element={<DailyReport />}/>
                    </Route>
                </Route>
                
                <Route path="/login"  element={<LoginPage />} />
          </Routes> 
      </HashRouter>
    )
}
