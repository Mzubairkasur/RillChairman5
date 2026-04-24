import { createStore } from 'redux';
import nameReducer from './reducer';

const store = createStore(nameReducer);

export default store;