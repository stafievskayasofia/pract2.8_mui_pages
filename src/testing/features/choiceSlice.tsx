// choiceSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ChoiceState {
  userAnswers: string[]; 
}

const initialState: ChoiceState = {
  userAnswers: [],
};

const choiceSlice = createSlice({
  name: 'choice',
  initialState,
  reducers: {
    saveChoice: (state, action: PayloadAction<{ quizIndex: number; answer: string }>) => {
      const { quizIndex, answer } = action.payload;
      state.userAnswers[quizIndex] = answer;
    },
    resetChoices: (state) => {
      state.userAnswers = [];
    },
  },
});

export const { saveChoice, resetChoices } = choiceSlice.actions;
export default choiceSlice.reducer;