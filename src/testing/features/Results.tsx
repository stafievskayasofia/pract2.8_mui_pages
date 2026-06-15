import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { quiz } from '../quizData';
import { Typography } from '@mui/material';

interface ResultsProps {
  index: number;
  correctAnswers: string[]
}

function Results({ index, correctAnswers }: ResultsProps) {
  const answers = useSelector((state: RootState) => 
    state.lists.lists[index]
  );
  const type = quiz[index].type;
  const choiceAnswer = useSelector((state: RootState) => state.choice.userAnswers[index]);

  const taskString = `Задание ${index + 1} : `;
  let resultString = '';
 
  if (type === 'C') {
    const correctQuestion = quiz[index].tasks.find(t => t.answer === '1')?.question ?? '';
    const isCorrect = choiceAnswer === correctQuestion;
    resultString = isCorrect ? 'Верно!' : `Неверно`;
  } else {
    if (!answers) return <></>;
    const countRight = correctAnswers.filter((value, idx) => value === answers[idx]).length;
    resultString = countRight === answers.length
      ? 'Все ответы верные!'
      : `Верных ответов — ${countRight}`;
  }
  return (
    <Typography sx={{ textAlign: 'center' }}>{ taskString + resultString }</Typography>
  );
}

export default Results;