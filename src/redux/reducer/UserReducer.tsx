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



const initialState = {
    loading: false,
    user: null,
    isAuthenticated: false,
    isDark: false,
    error: null,
};

const userReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case USER_LOGIN_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };
        case USER_LOGIN_SUCCESS:
            return {
                ...state,
                loading: false,
                user: action.payload,
                isAuthenticated: true,
                error: null
            };
        case USER_LOGIN_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        case USER_REGISTER_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };
        case USER_REGISTER_SUCCESS:
            return {
                ...state,
                loading: false,
                user: action.payload,
                error: null
            };
        case USER_REGISTER_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        case USER_LOGOUT_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };
        case USER_LOGOUT_SUCCESS:
            return {
                ...state,
                loading: false,
                user: null,
                isAuthenticated: false,
                error: null
            };
        case USER_LOGOUT_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        case USER_PROFILE_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };
        case USER_PROFILE_SUCCESS:
            return {
                ...state,
                loading: false,
                user: action.payload,
                isAuthenticated: true,
                error: null
            };
        case USER_PROFILE_FAIL:
            return {
                ...state,
                loading: false,
                isAuthenticated: false,
                user: null,
                error: action.payload
            };
        default:
            return state;
    }
};

export default userReducer;