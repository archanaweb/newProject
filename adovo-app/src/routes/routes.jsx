import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

import Dashboard from '../pages/dashboard/Dashboard';
import ManageCampaign from '../pages/campaigns/manage/ManageCampaign';
import RequestCampaign from '../pages/campaigns/request/RequestCampaign';
import CampaignDetail from '../pages/campaigns/detail/CampaignDetail';
import CreateCampaign from '../pages/campaigns/form/CreateCampaign';

import LandingPageList from '../pages/campaigns/config/landingpage/list/LandingPageList';
import LandingPageAdd from '../pages/campaigns/config/landingpage/add/LandingPageAdd';

import GoalList from '../pages/campaigns/config/goal/list/GoalList';
import GoalAdd from '../pages/campaigns/config/goal/add/GoalAdd';

import CreateGoal from '../pages/globalgoal/add/CreateGoal';
import ListGlobalGoal from '../pages/globalgoal/ListGlobalGoal';

import Publishers from '../pages/publisher/list/Publishers';
import CreatePublisher from '../pages/publisher/form/new/CreatePublisher';
import PublisherDetail from '../pages/publisher/detail/PublisherDetail';
import PersonalDetail from '../pages/publisher/form/new/partial/PersonalDetail';
import Postback from '../pages/publisher/form/new/partial/Postback';
import PaymentMethod from '../pages/publisher/form/new/partial/PaymentMethod';
import Setting from '../pages/publisher/form/new/partial/Setting';
import Advertisers from '../pages/advertiser/list/Advertiser';
import AdvertiserDetail from '../pages/advertiser/detail/AdvertiserDetail';
import CreateAdvertiser from '../pages/advertiser/form/new/CreateAdvertiser';
import AdvertiserPersonalDetail from '../pages/advertiser/form/new/partial/PersonalDetail';
import AdvertiserPostback from '../pages/advertiser/form/new/partial/AdvertiserPostback';
import AdvertiserSetting from '../pages/advertiser/form/new/partial/Setting';
import CreateManager from '../pages/manager/form/CreateManager';
import Managers from '../pages/manager/list/Managers';
import ManagerDetail from '../pages/manager/detail/ManagerDetail';
import PageNotFound from '../pages/not-found/PageNotFound';
import Layout from '../components/Layout/Layout';
import PrivateRoute from '../components/Route/PrivateRoute';
import LoginPage from '../pages/login/LoginPage';

import CreateRole from '../pages/role/form/CreateRole';
import Roles from '../pages/role/list/Roles';

import CampaignReport from '../pages/report/campaign/CampaignReport';
import PublisherReport from '../pages/report/publisher/PublisherReport';
import MonthlyReport from '../pages/report/monthly/MonthlyReport';
import DailyReport from '../pages/report/daily/DailyReport';
import ClickTransactions from '../pages/transations/click/ClickTransactions';
import Conversions from '../pages/transations/conversions/conversions';
import AdvertiserSentLogs from '../pages/transations/advertiser-sent-log/advertiser-sent-logs';
import PublisherPostbackLogs from '../pages/transations/publisher-postback-log/publisher-postback-logs';
import ScrollToTop from './ScrollToTop';
import CreateWizardCampaign from '../pages/campaigns/wizardForm/CreateWizard';

export default function TrakleadRoutes() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PrivateRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="campaigns/manage/" element={<ManageCampaign />} />
            <Route path="campaign/detail/:id" element={<CampaignDetail />} />
            <Route path="campaign/add/" element={<CreateCampaign />} />
            <Route path="wizardCampaign/add/" element={<CreateWizardCampaign />} />
            <Route path="campaign/add/:id" element={<CreateCampaign />} />
            <Route path="campaigns/request/" element={<RequestCampaign />} />

            <Route
              path="campaigns/:campaignId/landingpage/"
              element={<LandingPageList />}
            />
            <Route
              path="campaigns/:campaignId/landingpage/add"
              element={<LandingPageAdd />}
            />
            <Route
              path="campaigns/:campaignId/landingpage/edit/:id"
              element={<LandingPageAdd />}
            />

            <Route
              path="campaigns/:campaignId/goallist/"
              element={<GoalList />}
            />
            <Route
              path="campaigns/:campaignId/goallist/add"
              element={<GoalAdd />}
            />
            <Route
              path="campaigns/:campaignId/goallist/edit/:id"
              element={<GoalAdd />}
            />

            <Route path="goal/add" element={<CreateGoal />} />
            <Route path="goal/list" element={<ListGlobalGoal />} />

            <Route path="publishers" element={<Publishers />} />
            <Route path="publishers/:status" element={<Publishers />} />
            <Route path="publisher/detail/:id" element={<PublisherDetail />} />
            <Route path="publisher/add" element={<CreatePublisher />}>
              <Route index element={<PersonalDetail />} />
              <Route path=":id" element={<PersonalDetail />} />
              <Route path="postback/:id" element={<Postback />} />
              <Route path="payment/:id" element={<PaymentMethod />} />
              <Route path="setting/:id" element={<Setting />} />
            </Route>

            <Route path="advertisers" element={<Advertisers />} />
            <Route
              path="advertiser/detail/:id"
              element={<AdvertiserDetail />}
            />
            <Route path="advertiser/add" element={<CreateAdvertiser />}>
              <Route index element={<AdvertiserPersonalDetail />} />
              <Route path=":id" element={<AdvertiserPersonalDetail />} />
              <Route path="postback/:id" element={<AdvertiserPostback />} />
              <Route path="setting/:id" element={<AdvertiserSetting />} />
            </Route>

            <Route path="managers" element={<Managers />} />
            <Route path="manager/detail/:id" element={<ManagerDetail />} />
            <Route path="manager/add/" element={<CreateManager />} />
            <Route path="manager/add/:id" element={<CreateManager />} />

            <Route path="report/campaign" element={<CampaignReport />} />
            <Route path="report/publisher" element={<PublisherReport />} />
            <Route path="report/monthly" element={<MonthlyReport />} />
            <Route path="report/daily" element={<DailyReport />} />

            <Route path="transactions/clicks" element={<ClickTransactions />} />
            <Route path="transactions/conversions" element={<Conversions />} />
            <Route
              path="transactions/advertiser-sent-logs"
              element={<AdvertiserSentLogs />}
            />
            <Route
              path="transactions/publisher-postback-logs"
              element={<PublisherPostbackLogs />}
            />

            <Route path="roles" element={<Roles />} />
            <Route path="role/add/" element={<CreateRole />} />
            <Route path="role/add/:id" element={<CreateRole />} />

            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Route>
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </HashRouter>
  );
}
