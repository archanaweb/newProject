import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";
export function requestCampaignReport(
    {
        pageIndex,
        pageSize,
        campaignFilterValue,
        goalFilterValue,
        publisherFilterValue,
        advertiserFilterValue,
        managerFilterValue,
        currencyFilterValue
    }
) {
    const payload = {
        "kind": "traklead.SearchSpec",
        "pagination": {
            "offset": pageIndex,
            "limit": pageSize
        },
        "filter" :{
            "fields": {
                "campaignId": campaignFilterValue,
                "goal": goalFilterValue, 
                "publisherId": publisherFilterValue, 
                "advertiserId": advertiserFilterValue, 
                "managerId": managerFilterValue, 
                "currency": currencyFilterValue, 
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/advertiser-report/campaign`, payload); 
}