import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchAdvertiser({pageIndex, pageSize,  statusFilterValue, countryFilterValue , managerFilterValue}) {
    const payload = {
        "kind": "traklead.SearchSpec",
        "pagination": {
            "offset": pageIndex,
            "limit": pageSize
        },
        "filter" :{
            "fields": {
                "status": statusFilterValue,
                "managerId": managerFilterValue,
                "country": countryFilterValue, 
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/advertisers/search`, payload);
}

export function requestDropdownAdvertisers() {
    return axios.get(`${BASE_SERVER_URL}/advertisers/dropdown`);
}
