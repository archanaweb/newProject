import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";
const Status = {
    "Pending": "1",
    "Approved": "2",
    "Declined": "3",
    "Hold": "4",
}
export function requestFetchClicks(
    {
        pageIndex,
        pageSize,
        statusFilterValue,
        campaignFilterValue,
        goalFilterValue,
        publisherFilterValue,
        advertiserFilterValue,
        managerFilterValue,
        type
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
                "status": Status[statusFilterValue],
                "campaignId": campaignFilterValue,
                "goal": goalFilterValue, 
                "publisherId": publisherFilterValue, 
                "advertiserId": advertiserFilterValue, 
                "managerId": managerFilterValue, 
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/clicks/search`, payload); 
}