import axios from "../../../services/axios";
import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchCampaignRequests({
                    pageIndex,
                    pageSize,
                    statusFilterValue,
                    publisherFilterValue,
    }) {
    const payload = {
        "kind": "traklead.SearchSpec",
        "pagination": {
            "offset": pageIndex,
            "limit": pageSize
        },
        "filter" :{
            "fields": {
                "requestedStatus": statusFilterValue,
                "publisherId": publisherFilterValue
            }
        },
        "otherFilter": {
            "fields": {
                "requestStatus": statusFilterValue,
                "publisherId": publisherFilterValue, 
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/campaign-requests/search`, payload);
}
