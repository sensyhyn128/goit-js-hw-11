// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api';

const form = document.querySelector('.form');
form.addEventListener('submit', formHundler);

function formHundler(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const value = formData.get('search-text').trim();
  if (value === '') {
    return;
  }

  getImagesByQuery(value)
    .then(({ hits }) => {
      if (hits.length === 0) {
        iziToast.error({
          title: 'Error',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });
        return;
      }
      // виклик функції Render
    })
    .catch(() => {
      console.log('Something went wrong, try again :(');
    });
}
