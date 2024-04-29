import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestUserDetail() {
    return axios.get(BASE_SERVER_URL+"/auth/detail/USER");
}

export function requestDropdownUsers() {
    return axios.get(BASE_SERVER_URL+"/users/dropdown");
}

export function requestFetchUsers({pageIndex, pageSize,  statusFilterValue}) {
    const payload = {
        "kind": "traklead.SearchSpec",
        "pagination": {
            "offset": pageIndex,
            "limit": pageSize
        },
        "filter" :{
            "fields": {
                "status": statusFilterValue
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/users/search`, payload);
}
