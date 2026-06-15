import { FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { saveChoice } from './choiceSlice';
import { RootState } from '../../store';
import { tTasks } from '../quizData';

interface ComponentProps {
  index: number;
  tasks: tTasks;
}

function ChoiceList({ index, tasks }: ComponentProps) {
  const dispatch = useDispatch();
  const selected = useSelector((state: RootState) => state.choice.userAnswers[index] ?? '');

  return (
    <FormControl>
      <RadioGroup
        value={selected}
        onChange={(e) => {
          dispatch(saveChoice({ quizIndex: index, answer: e.target.value }));
        }}
      >
        {tasks.map((item, i) => (
          <FormControlLabel
            key={i}
            value={item.question}
            control={<Radio />}
            label={item.question}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}

export default ChoiceList;