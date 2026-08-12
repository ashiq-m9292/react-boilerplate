import { combineReducers } from 'redux';
import userReducer from './reducer/UserReducer';
import darkReducer from './reducer/DarkReducer';


const rootReducer = combineReducers({
    USER: userReducer,
    DARK: darkReducer
});

export default rootReducer;