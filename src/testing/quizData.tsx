export type tTasks ={
    "question": string;
    "answer": string;
}[]

export type tQuizes = {
    "id": number, 
    "type": "M" | "S" | "C",
    "title": string,
    "tasks": tTasks, 
}[];

export const quiz: tQuizes = [
  {
    "id": 1,
    "type": "M",
    "title": "Сопоставьте достопримечательность и город, в котором она расположена.",
    "tasks": [
      { "question": "Тадж-Махал", "answer": "Агра" },
      { "question": "Колизей", "answer": "Рим" },
      { "question": "Статуя Христа-Искупителя", "answer": "Рио-де-Жанейро" },
      { "question": "Акрополь", "answer": "Афины" },
      { "question": "Эйфелева башня", "answer": "Париж" },
      { "question": "Биг-Бен", "answer": "Лондон" },
    ]
  },
  {
    "id": 2,
    "type": "M",
    "title": "Сопоставьте достопримечательность и год её открытия.",
    "tasks": [
      { "question": "Эйфелева башня", "answer": "1889" },
      { "question": "Колизей", "answer": "80" },
      { "question": "Диснейленд", "answer": "1992" },
      { "question": "Версальский дворец", "answer": "1682" },
      { "question": "Бурдж-Халифа", "answer": "2010" },
      { "question": "Тадж-Махал", "answer": "1653" },
    ]
  },
  {
    "id": 3,
    "type": "S",
    "title": "Отсортируйте достопримечательности по стоимости входного билета от самого дешёвого к самому дорогому.",
    "tasks": [
      { "question": "Ниагарский водопад", "answer": "1" },
      { "question": "Колизей", "answer": "2" },
      { "question": "Версальский дворец", "answer": "3" },
      { "question": "Тадж-Махал", "answer": "4" },
      { "question": "Эйфелева башня", "answer": "5" },
      { "question": "Бурдж-Халифа", "answer": "6" },
    ]
  },
  {
    "id": 4,
    "type": "S",
    "title": "Отсортируйте достопримечательности по году открытия от самого раннего к самому позднему.",
    "tasks": [
      { "question": "Колизей", "answer": "1" },
      { "question": "Тадж-Махал", "answer": "2" },
      { "question": "Версальский дворец", "answer": "3" },
      { "question": "Эйфелева башня", "answer": "4" },
      { "question": "Диснейленд (Париж)", "answer": "5" },
      { "question": "Бурдж-Халифа", "answer": "6" },
    ]
  },
  {
    "id": 5,
    "type": "C",
    "title": "Выберите правильный ответ. В каком городе находится Тадж-Махал?",
    "tasks": [
      { "question": "Дели", "answer": "0" },
      { "question": "Мумбаи", "answer": "0" },
      { "question": "Агра", "answer": "1" },
      { "question": "Джайпур", "answer": "0" },
      { "question": "Калькутта", "answer": "0" },
      { "question": "Хайдарабад", "answer": "0" },
    ]
  },
  {
    "id": 6,
    "type": "C",
    "title": "Выберите правильный ответ. Какая из достопримечательностей является самой высокой?",
    "tasks": [
      { "question": "Эйфелева башня", "answer": "0" },
      { "question": "Тадж-Махал", "answer": "0" },
      { "question": "Колизей", "answer": "0" },
      { "question": "Бурдж-Халифа", "answer": "1" },
      { "question": "Акрополь", "answer": "0" },
      { "question": "Версальский дворец", "answer": "0" },
    ]
  },
]