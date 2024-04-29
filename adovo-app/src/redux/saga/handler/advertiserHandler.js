import { call, put } from "redux-saga/effects";
import {
  fetchAdvertiserSuccess,
  fetchAdvertiserFailed,
  fetchDropdownAdvertiserSuccess
} from "../../reducers/advertiser/advertiserSlice";

import { requestFetchAdvertiser, requestDropdownAdvertisers } from "../request/advertiserRequest";

export function* handleFetchAdvertiser(action) {
  try {
    const response = yield call(requestFetchAdvertiser, action.payload);
    const { data } = response;
    yield put(fetchAdvertiserSuccess({data}));
  } catch (error) {
    yield put(fetchAdvertiserFailed({error: error.response.data.message}));   
  }
}


export function* handleDropdownAdvertisersRequest() {
  try {
    const response = yield call(requestDropdownAdvertisers);
    const { data } = response;
    yield put(fetchDropdownAdvertiserSuccess({dropdownAdvertisers: data.items}));
  } catch (error) {
    console.log(error);   
  }
}
