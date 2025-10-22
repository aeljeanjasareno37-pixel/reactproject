    import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
        {
        img: "public/Projector.webp",
        name: "Projectors",
        cost: 200,
        quantity: 0,
    },
    {
        img: "public/Speaker.webp",
        name: "Speaker",
        cost: 35,
        quantity: 0,
    },
    {
        img: "public/Microphone.webp",
        name: "Microphones",
        cost: 45,
        quantity: 0,
    },
    {
        img: "public/Whiteboard.jpg",
        name: "Whiteboards",
        cost: 80,
        quantity: 0,
    },

    {
        img: "public/signage.jpg",
        name: "Signage",
        cost: 80,
        quantity: 0,
    },

  ],


  reducers: {
    incrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item) {
            item.quantity++;
        }
    },
    decrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item && item.quantity > 0) {
            item.quantity--;
        }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;