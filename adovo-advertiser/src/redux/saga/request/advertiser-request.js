import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestFetchAdvertiser() {
    return axios.get(`${BASE_SERVER_URL}/advertisers/detail`);
}

