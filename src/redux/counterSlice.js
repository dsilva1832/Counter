import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState:{
        count:0
    },
    reducers :{
        increment:(state)=>{
            state.count++
        },
        decrement:(state)=>{
            state.count--
        },
        reset : (state)=>{
            return{...state,count:0}
        },
        incrementByAmount : (state, actionByCounter)=>{  //actionByCounter = contains value entered in the textbox
            state.count += +actionByCounter.payload   //giving + infront of actionByCounter converts string into int
        }
    }
})

export const {increment, decrement, reset, incrementByAmount} = counterSlice.actions
export default counterSlice.reducer