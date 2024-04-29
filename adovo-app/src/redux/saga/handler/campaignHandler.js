import { call, put } from "redux-saga/effects";
import {
  fetchCampaignsSuccess,
  fetchCampaignsFailed,
  fetchDropdownCampaignsSuccess,
  fetchCategoriesSuccess,
  fetchVerticalsSuccess
} from "../../reducers/campaign/campaignSlice";

import { 
  requestFetchCampaigns,
  requestDropdownCampaigns,
  requestCategories,
  requestVerticals
} from "../request/campaignRequest";

export function* handleFetchCampaign(action) {
  try {
    const response = yield call(requestFetchCampaigns, action.payload);
    const { data } = response;
    yield put(fetchCampaignsSuccess({data}));
  } catch (error) {
    yield put(fetchCampaignsFailed({error: error.response.data.message}));   
  }
}

export function* handleDropdownCampaignsRequest() {
  try {
    const response = yield call(requestDropdownCampaigns);
    const { data } = response;
    yield put(fetchDropdownCampaignsSuccess({dropdownCampaigns: data.items}));
  } catch (error) {
    console.log(error);   
  }
}

export function* handleCategoriesRequest() {
  try {
    const response = yield call(requestCategories);
    const { data } = response;
    yield put(fetchCategoriesSuccess({categories: data.items}));
  } catch (error) {
    console.log(error);   
  }
}

export function* handleVerticalsRequest() {
  try {
    const response = yield call(requestVerticals);
    const { data } = response;
    yield put(fetchVerticalsSuccess({verticals: data.items}));
  } catch (error) {
    console.log(error);   
  }
}
