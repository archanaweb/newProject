import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchPublisherPostbackLogs(
    {
        pageIndex, pageSize, campaignFilterValue,
        publisherFilterValue, advertiserFilterValue,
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
                "publisherId": publisherFilterValue, 
                "advertiserId": advertiserFilterValue, 
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/publisher-postback-logs/search`, payload);
}