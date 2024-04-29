import { call, put } from "redux-saga/effects";
import {
  fetchCampaignsSuccess,
  fetchCampaignsFailed,
} from "../../reducers/campaign/campaignSlice";

import { 
  requestFetchCampaigns,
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
