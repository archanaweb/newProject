import {all, fork, takeEvery} from "redux-saga/effects";
import{ fetchCampaignReport } from "../../reducers/report/campaign-report-slice";
import {handleCampaignReport} from "../handler/campaign-report-handler";

function* watchFetchCampaignReportAction() {
    yield takeEvery(fetchCampaignReport.type, handleCampaignReport);
}

export default function* campaignReportSaga() {
    yield all([fork(watchFetchCampaignReportAction)]);
}