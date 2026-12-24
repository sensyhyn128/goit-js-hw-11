import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightbox = GLightbox({
  selector: '.glightbox',
  loop: true,
});

export function createGallery(images) {
  const markup = images
    .map(
      ({
        largeImageURL,
        webformatURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `
<li class="gallery-item">
  <a class="glightbox" data-description="${tags}" href="${largeImageURL} ">
    <img src="${webformatURL}" alt="${tags}" />
  </a>

  <div class="info">
    <p><span class="info-label">Likes</span> ${likes}</p>
    <p><span class="info-label">Views</span> ${views}</p>
    <p><span class="info-label">Comments</span> ${comments}</p>
    <p><span class="info-label">Downloads</span> ${downloads}</p>
  </div>
</li>
`;
      }
    )
    .join('');
  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.classList.remove('is-hidden');
}

export function hideLoader() {
  loader.classList.add('is-hidden');
}
