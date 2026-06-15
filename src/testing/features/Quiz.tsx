import { Box, Button, Container, Typography } from '@mui/material';
import { quiz } from "../quizData";
import Matching from './Matching';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import Results from './Results';
import {addList, resetAllLists} from './quizSlice';
import { resetChoices } from './choiceSlice';

function Quiz() {
  const dispatch = useDispatch();
  const [showResults, setShowResults] = useState(false);
  
  const correctAnswersList = quiz.map(item => {
  if (item.type === 'M') {
    return item.tasks.map(task => task.answer);
  } else if (item.type === 'S') {
    return item.tasks.map(task => task.question);
  } else {
    return [item.tasks.find(task => task.answer === "1")?.question || ""];
  }
});

  const handleCheck = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    dispatch(resetAllLists());
    dispatch(resetChoices());
    quiz.forEach((item, index) => {
      if (item.type === 'M') {
        const answers = item.tasks.map(task => task.answer).sort(() => Math.random() - 0.5);
        dispatch(addList({ index, items: answers }));
      } else if (item.type === 'S') {
        const questions = item.tasks.map(task => task.question).sort(() => Math.random() - 0.5);
        dispatch(addList({ index, items: questions }));
      } else if (item.type === 'C') {
        dispatch(addList({ index, items: [''] }));
      }
    });
    setShowResults(false);
  }; 
  return (
    <Container maxWidth="md">
      {quiz.map((item, index) => (
        <Box key={item.id} component="section" sx={{ m: 2, p:2 }}>
          <Typography variant="h5" gutterBottom>
                {index + 1}. { item.title }
          </Typography>
          <Matching index={index} tasks={ item.tasks }  type={item.type}/>
        </Box>
        ))}
      <Box sx={{ display: 'flex', justifyContent:'space-around' }}>
        <Button variant="contained" onClick={handleCheck}>Проверить</Button>
        <Button variant="contained" onClick={handleReset}>Начать снова</Button>
      </Box>
      {showResults && (
        <Box sx={{ mt: 4 }}>
          <Typography sx={{ textAlign: 'center', mb: 2 }}>
            Результаты тестирования
          </Typography>
          {quiz.map((item, index) => (
            <Results 
              key={index} 
              index={index} 
              correctAnswers={correctAnswersList[index]}
            />
          ))}
        </Box>
      )}
    </Container>
  );
}

export default Quiz