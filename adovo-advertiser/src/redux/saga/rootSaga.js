import { all, fork } from "redux-saga/effects";
import LoginSaga from "./watcher/loginSaga";
import AdvertiserSaga from "./watcher/advertiser-saga";
import CampaignSaga from "./watcher/campaignSaga";
import ClickSaga from "./watcher/clickSaga";
import ConversionSaga from "./watcher/conversionSaga";
import DropdownSaga from "./watcher/dropdownSaga";
import CampaignReportSaga from "./watcher/campaign-report-saga";
import MonthlyReportSaga from "./watcher/monthly-report-saga";
import DailyReportSaga from "./watcher/daily-report-saga";

export default function* rootSaga() {
    yield all([fork(LoginSaga)]);
    yield all([fork(AdvertiserSaga)]);
    yield all([fork(CampaignSaga)]);
    yield all([fork(ClickSaga)]);
    yield all([fork(ConversionSaga)]);
    yield all([fork(DropdownSaga)]);
    yield all([fork(CampaignReportSaga)]);
    yield all([fork(MonthlyReportSaga)]);
    yield all([fork(DailyReportSaga)]);
}