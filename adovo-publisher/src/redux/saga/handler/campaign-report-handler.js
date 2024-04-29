import { call, put } from "redux-saga/effects";
import {
  fetchCampaignReportSuccess,
  fetchCampaignReportFailed
} from "../../reducers/report/campaign-report-slice";

import { requestCampaignReport} from "../request/campaign-report-request";

export function* handleCampaignReport(action) {
  try {
    const response = yield call(requestCampaignReport, action.payload);
    const { data } = response;
    yield put(fetchCampaignReportSuccess({data}));
  } catch (error) {
    yield put(fetchCampaignReportFailed({error: error.response.data.message}));   
  }
}
