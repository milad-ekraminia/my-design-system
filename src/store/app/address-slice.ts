import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Province {
  ilAdi: string;
  ilKodu: string;
}

export interface District {
  ilceAdi: string;
  ilceKodu: string;
  ilKodu?: string; // Optional: to track which province this district belongs to
}

interface AddressState {
  provinceList: Province[];
  districtList: District[];
  isLoading: boolean;
  error: string | null;
}

const initialState: AddressState = {
  provinceList: [],
  districtList: [],
  isLoading: false,
  error: null,
};

const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {
    setProvinceList: (state, action: PayloadAction<Province[]>) => {
      state.provinceList = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setDistrictList: (state, action: PayloadAction<District[]>) => {
      state.districtList = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setAddressData: (
      state,
      action: PayloadAction<{ provinceList: Province[]; districtList: District[] }>
    ) => {
      state.provinceList = action.payload.provinceList;
      state.districtList = action.payload.districtList;
      state.isLoading = false;
      state.error = null;
    },
    setAddressLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setAddressError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearAddressData: (state) => {
      state.provinceList = [];
      state.districtList = [];
      state.error = null;
      state.isLoading = false;
    },
  },
});

export const {
  setProvinceList,
  setDistrictList,
  setAddressData,
  setAddressLoading,
  setAddressError,
  clearAddressData,
} = addressSlice.actions;
export default addressSlice.reducer;

