import { createSlice } from "@reduxjs/toolkit";


const userFromStorage = localStorage.getItem("userInfo") ? JSON.parse(localStorage.getItem("userInfo")) : null;

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: userFromStorage || null,
        token: userFromStorage?.token || null,
    },
    reducers: {
        loginSuccess : (state, action)=>{
            state.user ={
                _id: action.payload._id,
                name: action.payload.name,
                email: action.payload.email
            };
            state.token = action.payload.token;
            localStorage.setItem("userInfo", JSON.stringify({...state.user,
                token: state.token,
            }))
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem("userInfo");
        }
    }
})

export const { loginSuccess, logout} = authSlice.actions;
export default authSlice.reducer;