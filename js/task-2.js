const cards = [
    'Карточка-1',
    'Карточка-2',
    'Карточка-3',
    'Карточка-4',
    'Карточка-5',
]
// Видалення
const cardToRemove = 'Карточка-3';
const indexToRemove = cards.indexOf(cardToRemove);
cards.splice(indexToRemove, 1);
console.log(cards);

// Додати
const CardToInsert = 'Карточка-6';
const cardsLengh = cards.length;
cards.splice(cardsLengh, 0, CardToInsert);
console.log(cards);

// Оновити
const cardToUpdate = 'Карточка-4';
const indexToUpdate = cards.indexOf(cardToUpdate);
const updatedCard = 'Карточка-4.1';
cards.splice(indexToUpdate, 1, updatedCard);
console.log(cards);