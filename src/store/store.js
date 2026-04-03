import { combineReducers, createStore } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/es/storage';
import {
  transactionReducer,
  filtersReducer,
  userRoleReducer,
  themeReducer
} from './reducers';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['transactions', 'userRole', 'theme']
};

const rootReducer = combineReducers({
  transactions: transactionReducer,
  filters: filtersReducer,
  userRole: userRoleReducer,
  theme: themeReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
