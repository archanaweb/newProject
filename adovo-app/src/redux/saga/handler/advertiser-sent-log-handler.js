import { call, put } from "redux-saga/effects";
import {
  fetchAdvertiserSentLogsSuccess,
  fetchAdvertiserSentLogsFailed
} from "../../reducers/advertiser-sent-log/advertiser-sent-log-slice";

import { requestFetchAdvertiserSentLogs} from "../request/advertiser-sent-log-request";

export function* handleFetchAdvertiserSentLogs(action) {
  try {
    const response = yield call(requestFetchAdvertiserSentLogs, action.payload);
    const { data } = response;
    yield put(fetchAdvertiserSentLogsSuccess({data}));
  } catch (error) {
    yield put(fetchAdvertiserSentLogsFailed({error: error.response.data.message}));   
  }
}
