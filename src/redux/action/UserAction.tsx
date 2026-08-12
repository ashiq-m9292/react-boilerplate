const BASE_URL = import.meta.env.VITE_BASE_URL;
import { toast } from 'react-hot-toast';
import { api } from '../../utills/Api';
import {
    USER_LOGIN_REQUEST,
    USER_LOGIN_SUCCESS,
    USER_LOGIN_FAIL,
    USER_REGISTER_REQUEST,
    USER_REGISTER_SUCCESS,
    USER_REGISTER_FAIL,
    USER_LOGOUT_REQUEST,
    USER_LOGOUT_SUCCESS,
    USER_LOGOUT_FAIL,
    USER_PROFILE_REQUEST,
    USER_PROFILE_SUCCESS,
    USER_PROFILE_FAIL,
} from '../Constant';


// User Login
export const userLogin = (email: string, password: string) => async (dispatch: any) => {
    try {
        dispatch({ type: USER_LOGIN_REQUEST });
        const response = await api(`${BASE_URL}/api/v3/user/userlogin`, 'POST', { email, password });
        dispatch({ type: USER_LOGIN_SUCCESS, payload: response.user })
        toast.success(response.message || 'Login successful');
        return { success: true }
    } catch (error: any) {
        dispatch({
            type: USER_LOGIN_FAIL,
            payload: error.message
        });
        toast.error(error.message || 'Login failed');
        return { success: false }
    }
};

// User Register
export const userRegister = (name: string, email: string, password: string) => async (dispatch: any) => {
    try {
        dispatch({ type: USER_REGISTER_REQUEST });
        const response = await api(`${BASE_URL}/api/v3/user/usersignup`, 'POST', { name, email, password });
        console.log("response ", response)
        dispatch({ type: USER_REGISTER_SUCCESS, payload: response.user })
        toast.success(response.message || 'Registration successful');
        return { success: true }
    } catch (error: any) {
        dispatch({
            type: USER_REGISTER_FAIL,
            payload: error.message
        });
        toast.error(error.message || 'Registration failed');
        return { success: false }
    }
};

// User Logout
export const userLogout = () => async (dispatch: any) => {
    try {
        dispatch({ type: USER_LOGOUT_REQUEST });
        const response = await api(`${BASE_URL}/api/v3/user/userlogout`, 'POST');
        dispatch({ type: USER_LOGOUT_SUCCESS, payload: response });
        toast.success(response.message || 'Logout successful');
        return { success: true }
    } catch (error: any) {
        dispatch({
            type: USER_LOGOUT_FAIL,
            payload: error.message
        });
        toast.error(error.message || 'Logout failed');
        return { success: false }
    }
};

// User Profile
export const loadUser = () => async (dispatch: any) => {
    try {
        dispatch({ type: USER_PROFILE_REQUEST });
        const response = await api(`${BASE_URL}/api/v3/user/userprofile`, 'GET');
        dispatch({ type: USER_PROFILE_SUCCESS, payload: response })
        return { success: true }
    } catch (error: any) {
        dispatch({
            type: USER_PROFILE_FAIL,
            payload: error.message
        })
        return { success: false }
    }
};


