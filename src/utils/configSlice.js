import { createSlice } from "@reduxjs/toolkit";


const configSlice= createSlice({
    name:'config',
    initialState:{
        showMenu:true,
        videoList:null,
    },
    reducers:{
        toggleMenu:(state)=>{
            state.showMenu= !state.showMenu;
        },
        setVideosList:(state,actions)=>{
            state.videoList=actions.payload;
        }

    }
})


export const {toggleMenu,setVideosList}= configSlice.actions;
export default configSlice.reducer;