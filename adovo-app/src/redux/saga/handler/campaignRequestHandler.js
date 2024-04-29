import { call, put } from "redux-saga/effects";
import {
  fetchCampaignRequestsSuccess,
  fetchCampaignRequestsFailed,
} from "../../reducers/campaign/campaignRequestSlice";

import { 
  requestFetchCampaignRequests,
} from "../request/campaignRequestRequest";

export function* handleFetchCampaignRequests(action) {
  try {
    const response = yield call(requestFetchCampaignRequests, action.payload);
    const { data } = response;
    yield put(fetchCampaignRequestsSuccess({data}));
  } catch (error) {
    yield put(fetchCampaignRequestsFailed({error: error.response.data.message}));   
  }
}
