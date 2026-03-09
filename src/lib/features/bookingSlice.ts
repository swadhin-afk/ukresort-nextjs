import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type BookingState = {
  selectedResortId: string;
  nights: number;
};

const initialState: BookingState = {
  selectedResortId: "r1",
  nights: 2
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setSelectedResortId(state, action: PayloadAction<string>) {
      state.selectedResortId = action.payload;
    },
    setNights(state, action: PayloadAction<number>) {
      state.nights = Math.max(1, action.payload);
    }
  }
});

export const { setSelectedResortId, setNights } = bookingSlice.actions;
export default bookingSlice.reducer;
