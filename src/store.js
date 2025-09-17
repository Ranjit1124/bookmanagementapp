import { configureStore, createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    selectedBook: null,
    filter: "",        // title search
    genreFilter: "",   // genre dropdown
    statusFilter: "",  // availability status dropdown
  },
  reducers: {
    setSelectedBook: (state, action) => {
      state.selectedBook = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setGenreFilter: (state, action) => {
      state.genreFilter = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
  },
});

// Export actions
export const {
  setSelectedBook,
  setFilter,
  setGenreFilter,
  setStatusFilter,
} = uiSlice.actions;

// Configure store
export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
  },
});
