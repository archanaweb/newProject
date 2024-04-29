import { combineReducers } from "@reduxjs/toolkit";

import menuToggleReducer from "./ui/menuToggleSlice";
import loginReducer from "./auth/loginSlice";
import advertiserReducer from "./advertiser/advertiserSlice";
import userDetailReducer from "./auth/userDetailSlice";
import campaignReducer from "./campaign/campaignSlice";
import loaderReducer from "./ui/loaderSlice";
import modalReducer from "./ui/modalSlice";
import clickReducer from "./click/clickSlice";
import conversionReducer from "./conversion/conversionSlice";
import dropdownReducer from "./dropdown/dropdownSlice";
import campaignReportReducer from "./report/campaign-report-slice";
import monthlyReportReducer from "./report/monthly-report-slice";
import dailyReportReducer from "./report/daily-report-slice";

const rootReducer = combineReducers({
    menuToggle: menuToggleReducer,
    login: loginReducer,
    advertiser: advertiserReducer,
    userDetail: userDetailReducer,
    campaign: campaignReducer,
    loader: loaderReducer,
    modal: modalReducer,
    click: clickReducer,
    conversion: conversionReducer,
    dropdown: dropdownReducer,
    campaignReport: campaignReportReducer,
    monthlyReport: monthlyReportReducer,
    dailyReport: dailyReportReducer,
});

export default rootReducer;