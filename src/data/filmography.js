export const films = [
  { id: 'restaurant', title: 'Неприлично эстетично', category: 'Авторская концепция рекламы ресторана', width: 1080, height: 1920 },
  { id: 'pomc', title: 'ПОМЦ', category: 'Имиджевый ролик', width: 1280, height: 720, poster: 'pomc-call.webp' },
  { id: 'stillness', title: 'Arrive into Stillness', category: 'Архитектурный концепт', width: 712, height: 1288 },
  { id: 'afterglow', title: 'Afterglow', category: 'Имиджевый концепт', width: 720, height: 1280 },
  { id: 'wash', title: 'Премиальная мойка', category: 'Рекламный ролик', width: 720, height: 1280 },
  { id: 'salute', title: 'Бесконтактный салют', category: 'Новогодняя короткометражная комедия', width: 720, height: 1280 },
];

export function mediaPath(file) {
  return `${import.meta.env.BASE_URL}media/${file}`;
}
