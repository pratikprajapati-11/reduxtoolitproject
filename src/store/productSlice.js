import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    data:[],
    status:'idle'
};

const productSlice = createSlice({
    name:'products',
    initialState,
    //reducers to handle synchronous task
    reducers:{
        fetchProducts(state,action){
            state.data = action.payload;
        },
    },
    
    //extrareducers to handle asynchronous task
    extraReducers:(builder)=>{
        builder
        .addCase(getProducts.pending,(state,action)=>{
            state.status = 'loading';
        })
        .addCase(getProducts.fulfilled,(state,action)=>{
            state.data = action.payload;
            state.status = 'idle';
        })
        .addCase(getProducts.rejected,(state,action)=>{
            state.status = 'error'
        })
         
    }
})

//first we are dispatch action from the component but now from thunk
export const {fetchProducts} = productSlice.actions;

export default productSlice.reducer;


// api call with the help of redux
//from the UI we call this - thunk creator
// export function getProducts(){
//     return async function getproductsThunk(dispatch,getState){
//         //fetch data from api
//         const data = await fetch('https://fakestoreapi.com/products');
//         const result = await data.json();
//         dispatch(fetchProducts(result));
//     }
// }

export const getProducts = createAsyncThunk('products/get',async() => {
    const data = await fetch('https://fakestoreapi.com/products');
    const result = await data.json();
    return result;
})