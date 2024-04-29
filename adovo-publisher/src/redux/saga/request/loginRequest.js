import axios from "axios";

import { BASE_SERVER_URL } from "../../../constants/constants";

export function requestLogin({tenantId, userType, email, password}) {
    return axios.post(BASE_SERVER_URL+"/auth/login",{
        "kind": "traklead.Authentication",
        tenantId,
        userType,
        email, 
        password
    });
}
