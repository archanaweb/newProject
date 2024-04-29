const JWT_TOKEN_KEY = window.btoa("advertiser_jwt_token");
const JWT_USER_TYPE = window.btoa("user_type");
const CLICK_COLUMN_KEY = window.btoa("advertiser_click_columns");

export function getJwtTokenFromLocalStorage() {
    return getFromLocalStorage(JWT_TOKEN_KEY);
}

export function setJwtTokenToLocalStorage(jwtToken) {
    setToLocalStorage(JWT_TOKEN_KEY, jwtToken);
}

export function removeJwtTokenFromLocalStorage() {
    removeFromLocalStorage(JWT_TOKEN_KEY);
}

export function getUserTypeFromLocalStorage() {
    return getFromLocalStorage(JWT_USER_TYPE);
}

export function setUserTypeToLocalStorage() {
    setToLocalStorage(JWT_USER_TYPE, "PUBLISHER");
}

export function removeUserTypeFromLocalStorage() {
    removeFromLocalStorage(JWT_USER_TYPE);
}

export function setSelectedClickColumnsToLocalStorage(columns) {
    setToLocalStorage(CLICK_COLUMN_KEY, columns);
}

export function getSelectedClickColumnsFromLocalStorage() {
    return getFromLocalStorage(CLICK_COLUMN_KEY);
}

export function setToLocalStorage(key, value) {
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem(key, value);
    } else {
        console.log( "Sorry, your browser does not support Web Storage...");
    }
}

export function removeFromLocalStorage(key) {
    if (typeof(Storage) !== "undefined") {
        localStorage.removeItem(key);
    } else {
        console.log( "Sorry, your browser does not support Web Storage...");
    }
}

export function getFromLocalStorage(key) {
    if (typeof(Storage) !== "undefined") {
        return localStorage.getItem(key);
    } else {
        console.log( "Sorry, your browser does not support Web Storage...");
    }
    return '';
}
