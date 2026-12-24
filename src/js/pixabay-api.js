import axios from 'axios';
const API_KEY = '59349125-9e503ced8f9b2daa2d681b9e8';

export function getImagesByQuery(query) {
  return axios
    .get(`https://pixabay.com/api/`, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => {
      return response.data;
    });
}
