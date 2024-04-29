import axios from "../../../services/axios";
import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchCampaigns({
                    type,
                    pageIndex,
                    pageSize,
                    countryFilterValue,
                    visibilityFilterValue
    }) {
    const typeUrl = "all" === type? '' : type;
    const payload = {
        "kind": "traklead.SearchSpec",
        "pagination": {
            "offset": pageIndex,
            "limit": pageSize
        },
        "filter" :{
            "fields": {
                "country": countryFilterValue, 
                "privacy": visibilityFilterValue
            }
        },
        "otherFilter" :{
            "fields": {
                "requestStatus": typeUrl 
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/publisher-campaigns/search`, payload);
}
