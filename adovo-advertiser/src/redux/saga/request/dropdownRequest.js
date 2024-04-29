import axios from "../../../services/axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestCampaignDropdown() {
    return axios.get(`${BASE_SERVER_URL}/campaigns/dropdown`);
}

export function requestAdvertiserDropdown() {
    return axios.get(`${BASE_SERVER_URL}/advertisers/dropdown`);
}

export function requestManagerDropdown() {
    return axios.get(`${BASE_SERVER_URL}/users/dropdown`);
}

