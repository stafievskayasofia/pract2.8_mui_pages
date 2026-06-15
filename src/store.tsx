import { configureStore } from '@reduxjs/toolkit';
import listsReducer from './testing/features/quizSlice';
import choiceReducer from './testing/features/choiceSlice';

const store = configureStore({
  reducer: {
    lists: listsReducer,
    choice: choiceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;