import {
    DARK_USER_REQUEST,
    DARK_USER_SUCCESS,
    DARK_USER_FAIL,
    GET_DARK_MODE_REQUEST,
    GET_DARK_MODE_SUCCESS,
    GET_DARK_MODE_FAIL
} from '../Constant';

const initialState = {
    darkLoading: false,
    isDark: false,
    error: null,
};

const darkReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case GET_DARK_MODE_REQUEST:
            return {
                ...state,
                darkLoading: true,
                error: null
            };
        case GET_DARK_MODE_SUCCESS:
            return {
                ...state,
                darkLoading: false,
                isDark: action.payload,
                error: null
            };
        case GET_DARK_MODE_FAIL:
            return {
                ...state,
                darkLoading: false,
                error: action.payload
            };
        case DARK_USER_REQUEST:
            return {
                ...state,
                darkLoading: true,
                error: null
            };
        case DARK_USER_SUCCESS:
            return {
                ...state,
                darkLoading: false,
                isDark: action.payload,
                error: null
            };
        case DARK_USER_FAIL:
            return {
                ...state,
                darkLoading: false,
                error: action.payload
            };
        default:
            return state;
    }
};

export default darkReducer;