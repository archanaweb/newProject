import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchConversions(
    {
        pageIndex, pageSize,  statusFilterValue,
        campaignFilterValue , goalFilterValue,
        publisherFilterValue, advertiserFilterValue,
        managerFilterValue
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
                "status": statusFilterValue,
                "campaignId": campaignFilterValue,
                "goal": goalFilterValue, 
                "publisherId": publisherFilterValue, 
                "advertiserId": advertiserFilterValue, 
                "managerId": managerFilterValue, 
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/conversions/search`, payload); 
}