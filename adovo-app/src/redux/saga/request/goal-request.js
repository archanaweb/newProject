import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestDropdownGoals() {
    return axios.get(BASE_SERVER_URL+"/goals/dropdown");
}

export function requestFetchGoals({pageIndex, pageSize,  nameFilterValue}) {
    const payload = {
        "kind": "traklead.SearchSpec",
        "pagination": {
            "offset": pageIndex,
            "limit": pageSize
        },
        "filter" :{
            "fields": {
                "name": nameFilterValue
            }
        }
    }
    return axios.post(`${BASE_SERVER_URL}/goals/search`, payload);
}
