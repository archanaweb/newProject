import { call, put } from "redux-saga/effects";
import {
  fetchAdvertiserSuccess,
  fetchAdvertiserFailed,
} from "../../reducers/advertiser/advertiserSlice";

import { requestFetchAdvertiser } from "../request/advertiser-request";

export function* handleFetchAdvertiser() {
  try {
    const response = yield call(requestFetchAdvertiser);
    const { data } = response;
    yield put(fetchAdvertiserSuccess({data}));
  } catch (error) {
    yield put(fetchAdvertiserFailed({error: error.response.data.message}));   
  }
}