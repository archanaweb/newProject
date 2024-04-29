import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchClicks(
    {
        pageIndex,
        pageSize,
        goalFilterValue,
        campaignFilterValue,
        clickIdSearchValue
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
                "clickId": clickIdSearchValue,
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/clicks/advertiser-search`, payload);
}