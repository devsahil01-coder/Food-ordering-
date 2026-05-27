import {configureStore} from "@reduxjs/toolkit"
import cartSilce from "./CartSlice"
export const store = configureStore({
    reducer:{
        cart:cartSilce
    },
   
})