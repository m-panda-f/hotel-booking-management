import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  isAuthenticated: !!localStorage.getItem("user"),
  cartcount: 0,
  cart: [],
};

export const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLogin: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      // Save to localStorage here too!
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    setlogout: (state) => {
      state.user = null;
      state.cartcount = 0;
      state.cart = [];
      state.isAuthenticated = false;
      localStorage.removeItem("user");
    },
    // Add these to your AuthSlice reducers
    setRooms: (state, action) => {
      state.rooms = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setLogin, setlogout,setRooms, setLoading } =
  AuthSlice.actions;

export default AuthSlice.reducer;
