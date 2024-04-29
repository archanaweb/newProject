import axios from "../../../services/axios";
import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchCampaigns({
                    pageIndex,
                    pageSize,
                    statusFilterValue,
                    countryFilterValue,
                    advertiserFilterValue,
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
                "status": statusFilterValue,
                "country": countryFilterValue, 
                "advertiserId": advertiserFilterValue,
                "privacy": visibilityFilterValue, 
            }
        }
    }
    return axios.post(BASE_SERVER_URL+"/campaigns/search", payload);
}

export function requestDropdownCampaigns() {
    return axios.get(`${BASE_SERVER_URL}/campaigns/dropdown`);
}

export function requestCategories() {
    return axios.get(`${BASE_SERVER_URL}/categories`);
}

export function requestVerticals() {
    return axios.get(`${BASE_SERVER_URL}/verticals`);
}
