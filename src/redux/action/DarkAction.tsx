const BASE_URL = import.meta.env.VITE_BASE_URL;
import { toast } from 'react-hot-toast';
import { api } from '../../utills/Api';
import {
    DARK_USER_REQUEST,
    DARK_USER_SUCCESS,
    DARK_USER_FAIL,
    GET_DARK_MODE_REQUEST,
    GET_DARK_MODE_SUCCESS,
    GET_DARK_MODE_FAIL
} from '../Constant';


// Dark Mode
export const darkUser = () => async (dispatch: any) => {
    try {
        dispatch({ type: DARK_USER_REQUEST });
        const response = await api(`${BASE_URL}/api/v3/user/userdarkmode`, 'PUT');
        dispatch({ type: DARK_USER_SUCCESS, payload: response.isDark });
        // toast.success(response.message || 'Dark mode successful');
        return { success: true }
    } catch (error: any) {
        dispatch({
            type: DARK_USER_FAIL,
            payload: error.message
        });
        toast.error(error.message || 'Dark mode failed');
        return { success: false }
    }
};

// get dark mode
export const getDarkMode = () => async (dispatch: any) => {
    try {
        dispatch({ type: GET_DARK_MODE_REQUEST });
        const response = await api(`${BASE_URL}/api/v3/user/usergetdarkmode`, 'GET');
        dispatch({ type: GET_DARK_MODE_SUCCESS, payload: response.isDark });
        return { success: true }
    } catch (error: any) {
        dispatch({
            type: GET_DARK_MODE_FAIL,
            payload: error.message
        });
        return { success: false }
    }
};