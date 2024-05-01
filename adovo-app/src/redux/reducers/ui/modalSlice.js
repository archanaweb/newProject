import { createSlice } from '@reduxjs/toolkit';

const modalSlice = createSlice({
  name: 'modal',
  initialState: {
    showModal: false,
    profileImageShow: false,
  },
  reducers: {
    showModal: (state) => {
      state.showModal = true;
    },
    closeModal: (state) => {
      state.showModal = false;
    },
    openProfileImage: (state) => {
      state.profileImageShow = true;
    },
    closeProfileImage: (state) => {
      state.profileImageShow = false;
    },
  },
});

export const { showModal, closeModal, openProfileImage, closeProfileImage } =
  modalSlice.actions;

export default modalSlice.reducer;
