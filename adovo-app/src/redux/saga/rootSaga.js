import { all, fork } from "redux-saga/effects";
import LoginSaga from "./watcher/loginSaga";
import PublisherSaga from "./watcher/publisherSaga";
import AdvertiserSaga from "./watcher/advertiserSaga";
import UserDetailSaga from "./watcher/userDetailSaga";
import CampaignSaga from "./watcher/campaignSaga";
import CampaignRequestSaga from "./watcher/campaignRequestSaga";
import ClickSaga from "./watcher/clickSaga";
import ConversionSaga from "./watcher/conversion-saga";
import PublisherPostbackLogSaga from "./watcher/publisher-postback-log-saga";
import AdvertiserSentLogSaga from "./watcher/advertiser-sent-log-saga";
import GoalSaga from "./watcher/goal-saga";
import CampaignReportSaga from "./watcher/campaign-report-saga";
import PublisherReportSaga from "./watcher/publisher-report-saga";
import MonthlyReportSaga from "./watcher/monthly-report-saga";
import DailyReportSaga from "./watcher/daily-report-saga";

export default function* rootSaga() {
    yield all([fork(LoginSaga)]);
    yield all([fork(PublisherSaga)]);
    yield all([fork(AdvertiserSaga)]);
    yield all([fork(UserDetailSaga)]);
    yield all([fork(CampaignSaga)]);
    yield all([fork(ClickSaga)]);
    yield all([fork(ConversionSaga)]);
    yield all([fork(PublisherPostbackLogSaga)]);
    yield all([fork(AdvertiserSentLogSaga)]);
    yield all([fork(CampaignRequestSaga)]);
    yield all([fork(GoalSaga)]);
    yield all([fork(CampaignReportSaga)]);
    yield all([fork(PublisherReportSaga)]);
    yield all([fork(MonthlyReportSaga)]);
    yield all([fork(DailyReportSaga)]);
}
