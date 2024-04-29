import axios from "../../../services/axios";
import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchCampaigns({
                    pageIndex,
                    pageSize,
                    countryFilterValue,
                    visibilityFilterValue
    }) {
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
        }
    }
    return axios.post(`${BASE_SERVER_URL}/advertiser-campaigns/search`, payload);
}
