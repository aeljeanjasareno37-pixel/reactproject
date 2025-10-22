// venueSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const venueSlice = createSlice({
  name: "venue",
  initialState: [
    {
      img: "https://aceevents.eu/wp-content/uploads/2025/02/boardroom-style-setup.jpg",
      name: "Conference Room (Capacity:15)",
      cost: 1500,
      quantity: 0,
    },
    {
      img: "https://dewaperedamruangan.com/wp-content/uploads/2019/12/auditorium-Hall.png",
      name: "Auditorium Hall (Capacity:200)",
      cost: 5500,
      quantity: 0,
    },
    {
      img: "https://hightechsystemspark.com/wp-content/uploads/sites/28/2020/03/image2-1536x1152.jpeg",
      name: "Presentation Room (Capacity:50)",
      cost: 3500,
      quantity: 0,
    },
    {
      img: "https://i.pinimg.com/originals/8d/c0/6e/8dc06e02a176fbb2366d50d7f14ddce2.jpg",
      name: "Large Meeting Room (Capacity:10)",
      cost: 1000,
      quantity: 0,
    },
    {
      img: "https://www.lib.ncsu.edu/sites/default/files/styles/large_16_9/public/2020-06/hunt-2327.jpg?itok=GHBinKG6",
      name: "Small Meeting Room (Capacity:5)",
      cost: 800,
      quantity: 0,
    },
  
  ],
  reducers: {
   
    incrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index]) {
        if (state[index].name === " Auditorium Hall (Capacity:200)" && state[index].quantity >= 3) {
          return;        }
        state[index].quantity++;
      }
    },
    decrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;