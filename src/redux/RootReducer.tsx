import { combineReducers } from 'redux';
import userReducer from './reducer/UserReducer';


const rootReducer = combineReducers({
    USER: userReducer
});

export default rootReducer;