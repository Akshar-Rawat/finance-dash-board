// Transaction Actions
export const ADD_TRANSACTION = 'ADD_TRANSACTION';
export const UPDATE_TRANSACTION = 'UPDATE_TRANSACTION';
export const DELETE_TRANSACTION = 'DELETE_TRANSACTION';
export const SET_TRANSACTIONS = 'SET_TRANSACTIONS';

// Filter Actions
export const SET_SEARCH_FILTER = 'SET_SEARCH_FILTER';
export const SET_CATEGORY_FILTER = 'SET_CATEGORY_FILTER';
export const SET_TYPE_FILTER = 'SET_TYPE_FILTER';

// Role Actions
export const SET_USER_ROLE = 'SET_USER_ROLE';

// Theme Actions
export const TOGGLE_THEME = 'TOGGLE_THEME';

// Transaction Action Creators
export const addTransaction = (transaction) => ({
  type: ADD_TRANSACTION,
  payload: transaction
});

export const updateTransaction = (id, transaction) => ({
  type: UPDATE_TRANSACTION,
  payload: { id, transaction }
});

export const deleteTransaction = (id) => ({
  type: DELETE_TRANSACTION,
  payload: id
});

export const setTransactions = (transactions) => ({
  type: SET_TRANSACTIONS,
  payload: transactions
});

// Filter Action Creators
export const setSearchFilter = (search) => ({
  type: SET_SEARCH_FILTER,
  payload: search
});

export const setCategoryFilter = (category) => ({
  type: SET_CATEGORY_FILTER,
  payload: category
});

export const setTypeFilter = (type) => ({
  type: SET_TYPE_FILTER,
  payload: type
});

// Role Action Creators
export const setUserRole = (role) => ({
  type: SET_USER_ROLE,
  payload: role
});

// Theme Action Creators
export const toggleTheme = () => ({
  type: TOGGLE_THEME
});
