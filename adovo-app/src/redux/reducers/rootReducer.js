import { combineReducers } from "@reduxjs/toolkit";
import menuToggleReducer from "./ui/menuToggleSlice";
import loginReducer from "./auth/loginSlice";
import publisherReducer from "./publisher/publisherSlice";
import advertiserReducer from "./advertiser/advertiserSlice";
import userDetailReducer from "./auth/userDetailSlice";
import campaignReducer from "./campaign/campaignSlice";
import loaderReducer from "./ui/loaderSlice";
import modalReducer from "./ui/modalSlice";
import clickReducer from "./click/clickSlice";
import conversionReducer from "./conversion/conversions-slice";
import publisherPostbackLogReducer from "./publisher-postback-log/publisher-postback-log-slice";
import advertiserSentLogLogReducer from "./advertiser-sent-log/advertiser-sent-log-slice";
import campaignRequestReducer from "./campaign/campaignRequestSlice";
import goalReducer from "./goal/goal-slice";
import campaignReportReducer from "./report/campaign-report-slice";
import publisherReportReducer from "./report/publisher-report-slice";
import monthlyReportReducer from "./report/monthly-report-slice";
import dailyReportReducer from "./report/daily-report-slice";


const rootReducer = combineReducers({
    menuToggle: menuToggleReducer,
    login: loginReducer,
    publisher: publisherReducer,
    advertiser: advertiserReducer,
    userDetail: userDetailReducer,
    campaign: campaignReducer,
    campaignRequest: campaignRequestReducer,
    loader: loaderReducer,
    modal: modalReducer,
    click: clickReducer,
    conversion: conversionReducer,
    publisherPostbackLog: publisherPostbackLogReducer,
    advertiserSentLog: advertiserSentLogLogReducer,
    goal: goalReducer,
    campaignReport: campaignReportReducer,
    publisherReport: publisherReportReducer,
    monthlyReport: monthlyReportReducer,
    dailyReport: dailyReportReducer,
})

export default rootReducer;
