import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ResortFiltersState = {
  location: string;
  maxPrice: number;
  minRating: number;
};

const initialState: ResortFiltersState = {
  location: "All",
  maxPrice: 500,
  minRating: 0
};

const resortFiltersSlice = createSlice({
  name: "resortFilters",
  initialState,
  reducers: {
    setLocation(state, action: PayloadAction<string>) {
      state.location = action.payload;
    },
    setMaxPrice(state, action: PayloadAction<number>) {
      state.maxPrice = action.payload;
    },
    setMinRating(state, action: PayloadAction<number>) {
      state.minRating = action.payload;
    },
    resetFilters() {
      return initialState;
    }
  }
});

export const { setLocation, setMaxPrice, setMinRating, resetFilters } = resortFiltersSlice.actions;
export default resortFiltersSlice.reducer;
