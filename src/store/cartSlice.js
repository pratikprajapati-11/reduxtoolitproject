import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
        add(state,action){
            state.push(action.payload);
        },

        remove(state,action){
            // filter - creates a new array that pass the test
            // false - item.id === action.payload - exclude item from new array
            // true - item.id !== action.payload - add item in new array
            return state.filter(item => item.id !== action.payload); 
        }
    }
})

export const {add,remove} = cartSlice.actions;

export default cartSlice.reducer;