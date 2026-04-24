import {combineReducers} from "redux"
import appReducers from "./appReducers"
import authReducer from './authReducers'

const rootReducers = combineReducers({
    auth : authReducer,
    app : appReducers,
})

export default rootReducers
