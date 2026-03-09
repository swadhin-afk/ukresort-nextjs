import { configureStore } from "@reduxjs/toolkit";
import resortFiltersReducer from "@/lib/features/resortFiltersSlice";
import bookingReducer from "@/lib/features/bookingSlice";

export const store = configureStore({
  reducer: {
    resortFilters: resortFiltersReducer,
    booking: bookingReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
