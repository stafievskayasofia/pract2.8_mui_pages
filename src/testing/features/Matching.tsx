import { Grid, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import {tTasks} from "../quizData"
import SortableList from './SortableList';
import ChoiceList from './ChoiceList';
import { useMemo } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addList } from './quizSlice';

interface ComponentProps {
    index: number,
    tasks: tTasks;
    type: "M" | "S" | "C";
  }

function Matching({index, tasks, type }: ComponentProps) {
    const answers = useMemo(() => {
        if (type === 'M') {
            return tasks.map(item => item.answer).sort(() => Math.random() - 0.5);
        } else if (type === 'S') {
            return tasks.map(item => item.question).sort(() => Math.random() - 0.5);
        }
        return [];
    }, [tasks]);
     const dispatch = useDispatch();
     // Сохраняем список ответов очередного задания в хранилище
    useEffect(() => {
      if (type !== 'C') {
        dispatch(addList({ index, items: answers }));//отправляет действия в Redux-хранилище.
    } 
    }, []);
     if (type === 'C') {
      return <ChoiceList index={index} tasks={tasks} />;
    }
  return (
    <Grid container spacing={2}>
      {type === "M" && (
      <Grid size={6}>
        <List>
          {tasks.map((item, index) => (
          <ListItem key={index}>
            <ListItemButton 
              sx={{
                border: '1px solid gray',
                borderRadius: '5px',
                textAlign: 'right',
            }}>
              <ListItemText primary={item.question} />
           </ListItemButton>
          </ListItem> 
          ))}
        </List>
      </Grid>
      )}

      <Grid size={type === "M" ? 6 : 12}>
    <SortableList index={index} answers={answers}/>
      </Grid>
    </Grid>
     
  );
}

export default Matching