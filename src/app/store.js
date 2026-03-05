import {configureStore} from '@reduxjs/toolkit';
import cartReducer from '../features/cartSlice';
import authReducer from '../features/authSlice';

export const Store = configureStore({
    reducer: {
        //auth
        cart: cartReducer,
        auth : authReducer,
    },
});