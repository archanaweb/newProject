import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchConversions(
    {
        pageIndex,
        pageSize,
        goalFilterValue,
        campaignFilterValue,
        statusFilterValue,
        conversionIdSearchValue,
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
                "conversionId": conversionIdSearchValue,
                "status": statusFilterValue,
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/conversions/advertiser-search`, payload);
}