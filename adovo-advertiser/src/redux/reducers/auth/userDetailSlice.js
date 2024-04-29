import { createSlice } from "@reduxjs/toolkit";
import {removeJwtTokenFromLocalStorage} from '../../../services/localStorage';

const userDetailSlice = createSlice({
    name: "user",
    initialState: {
        user: {},
        users:[],
        dropdownUsers: [],
        roles:{},
        permissions:[],
        selectedUserIds: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        statusFilterValue: '',    
    },
    reducers: {
        fetchUserDetail: (state) => {
        },
        fetchDropdownUser: (state) => {
        },
        fetchUserDetailSuccess: (state, action) => {
            state.user = action.payload.user;
            state.permissions = [...new Set(action.payload.user.roles.map(role => role.permissions).flatMap(permission => permission))];
            const userRoles = {};
            action.payload.user.roles.map(role => userRoles[role.id] = role.roleName);
            state.roles = userRoles;
        },
        fetchDropdownUserSuccess: (state, action) => {
            state.dropdownUsers = action.payload.dropdownUsers;
        },
        fetchUsers: (state) => {
            state.loading = true;
        },
        fetchUsersSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.users = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchUsersFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
            removeJwtTokenFromLocalStorage()
        },
        setStatusFilterValue: (state, action) => {
            state.statusFilterValue = action.payload.status;
        },
        setSelectedUserIds: (state, action) => {
            state.selectedUserIds = action.payload.selectedUserIds;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const {
    fetchUserDetail,
    fetchUserDetailSuccess,
    fetchUsers,
    fetchUsersSuccess,
    fetchUsersFailed,
    setStatusFilterValue,
    setSelectedUserIds,
    refreshTable,
    fetchDropdownUser,
    fetchDropdownUserSuccess,
} = userDetailSlice.actions;

export default userDetailSlice.reducer;