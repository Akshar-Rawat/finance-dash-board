import {
  ADD_TRANSACTION,
  UPDATE_TRANSACTION,
  DELETE_TRANSACTION,
  SET_TRANSACTIONS,
  SET_SEARCH_FILTER,
  SET_CATEGORY_FILTER,
  SET_TYPE_FILTER,
  SET_USER_ROLE,
  TOGGLE_THEME
} from './actions';

const initialState = {
  transactions: [],
  filters: {
    search: '',
    category: 'all',
    type: 'all'
  },
  userRole: 'viewer', // 'viewer' or 'admin'
  theme: 'light' // 'light' or 'dark'
};

// Transaction reducer
export const transactionReducer = (state = initialState.transactions, action) => {
  switch (action.type) {
    case ADD_TRANSACTION:
      return [...state, { ...action.payload, id: Date.now().toString() }];
    
    case UPDATE_TRANSACTION:
      return state.map(transaction =>
        transaction.id === action.payload.id
          ? { ...transaction, ...action.payload.transaction }
          : transaction
      );
    
    case DELETE_TRANSACTION:
      return state.filter(transaction => transaction.id !== action.payload);
    
    case SET_TRANSACTIONS:
      return action.payload;
    
    default:
      return state;
  }
};

// Filters reducer
export const filtersReducer = (state = initialState.filters, action) => {
  switch (action.type) {
    case SET_SEARCH_FILTER:
      return { ...state, search: action.payload };
    
    case SET_CATEGORY_FILTER:
      return { ...state, category: action.payload };
    
    case SET_TYPE_FILTER:
      return { ...state, type: action.payload };
    
    default:
      return state;
  }
};

// User role reducer
export const userRoleReducer = (state = initialState.userRole, action) => {
  switch (action.type) {
    case SET_USER_ROLE:
      return action.payload;
    
    default:
      return state;
  }
};

// Theme reducer
export const themeReducer = (state = initialState.theme, action) => {
  switch (action.type) {
    case TOGGLE_THEME:
      return state === 'light' ? 'dark' : 'light';
    
    default:
      return state;
  }
};
