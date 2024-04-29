import { call, put } from "redux-saga/effects";
import {
  fetchClicksSuccess,
  fetchClicksFailed
} from "../../reducers/click/clickSlice";

import { requestFetchClicks} from "../request/clickRequest";

export function* handleFetchClicks(action) {
  try {
    const response = yield call(requestFetchClicks, action.payload);
    const { data } = response;
    yield put(fetchClicksSuccess({data}));
  } catch (error) {
    yield put(fetchClicksFailed({error: error.response.data.message}));   
  }
}
