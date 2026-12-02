import storage from 'redux-persist/lib/storage'

const reduxPersistConfig = {
  key: 'root',
  version: 1,
  storage,
  // Only keep the signed-in session; lists are fetched fresh from the API
  whitelist: ['auth']
}

export default reduxPersistConfig
