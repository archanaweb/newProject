import { createSlice } from "@reduxjs/toolkit";

const goalSlice = createSlice({
    name: "goal",
    initialState: {
        goals: [],
        dropdownGoals: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        nameFilterValue: '',    
    },
    reducers: {
        fetchGoals: (state) => {
            state.loading = true;
        },
        fetchDropdownGoals: (state) => {
            state.loading = true;
        },
        fetchDropdownGoalsSuccess: (state, action) => {
            state.loading = false;
            state.dropdownGoals = action.payload.dropdownGoals;
        },
        fetchGoalsSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.goals = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchGoalsFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
        },
        setNameFilterValue: (state, action) => {
            state.statusFilterValue = action.payload.status;
        },
    
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const {
    fetchGoals,
    fetchGoalsSuccess,
    fetchGoalsFailed,
    setNameFilterValue,
    refreshTable,
    fetchDropdownGoals,
    fetchDropdownGoalsSuccess,
} = goalSlice.actions;

export default goalSlice.reducer;