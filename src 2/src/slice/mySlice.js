import { createSlice } from "@reduxjs/toolkit";




const init={
    cakeData:[

        {cakecode:101,cakename:"chocolate",cakeprice:13.4,caketopping:'sprinkls',size:'small',cakebox:'yes'},
        {cakecode:102,cakename:"vanilla",cakeprice:9.3,caketopping:'serup',size:'meduim',cakebox:'no'},
        {cakecode:103,cakename:"orange",cakeprice:10,caketopping:'serup',size:'large',cakebox:'yes'}
    ]
}

const mySlice=createSlice({

    name:'cake',
    initialState:init,
    reducers:{
        addCake:(state,action)=>{

            const Newcake={
                    cakecode:action.payload.cakecode,
                    cakename:action.payload.cakename,
                    cakeprice:action.payload.cakeprice,
                    caketopping:action.payload.caketopping,
                    size:action.payload.size,
                    cakebox:action.payload.cakebox,


            }
            state.cakeData.push(Newcake)


        }

    }
})
export default mySlice.reducer
export const {addCake} =mySlice.actions