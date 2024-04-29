import { call, put } from "redux-saga/effects";
import {
  fetchCampaignDropdownSuccess,
  fetchAdvertiserDropdownSuccess,
  fetchManagerDropdownSuccess,
} from "../../reducers/dropdown/dropdownSlice";

import { 
  requestCampaignDropdown,
  requestAdvertiserDropdown,
  requestManagerDropdown 
} from "../request/dropdownRequest";

export function* handleRequestCampaignDropdown() {
  try {
    const response = yield call(requestCampaignDropdown);
    const { data } = response;
    yield put(fetchCampaignDropdownSuccess({data}));
  } catch (error) {
    console.log(error)
  }
}

export function* handleRequestAdvertiserDropdown() {
  try {
    const response = yield call(requestAdvertiserDropdown);
    const { data } = response;
    yield put(fetchAdvertiserDropdownSuccess({data}));
  } catch (error) {
    console.log(error);  
  }
}

export function* handleRequestManagerDropdown() {
  try {
    const response = yield call(requestManagerDropdown);
    const { data } = response;
    yield put(fetchManagerDropdownSuccess({data}));
  } catch (error) {
    console.log(error);   
  }
}