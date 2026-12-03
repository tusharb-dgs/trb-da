import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const cards = document.createElement('ul');

  [...block.children].forEach((row) => {
    const item = document.createElement('li');
    item.className = 'feature-cards-card';

    const authoredLink = row.querySelector('a[href]');
    const cardLink = document.createElement(authoredLink ? 'a' : 'div');
    cardLink.className = 'feature-cards-link';
    if (authoredLink) cardLink.setAttribute('href', authoredLink.getAttribute('href'));

    [...row.querySelectorAll('a[href]')].forEach((link, index) => {
      const label = document.createElement('span');
      label.className = index === 0 ? 'feature-cards-cta-label' : 'feature-cards-inline-label';
      label.append(...link.childNodes);
      link.replaceWith(label);
    });

    const picture = row.querySelector('picture');
    const imageCell = picture && [...row.children].find((cell) => cell.contains(picture));
    const image = document.createElement('div');
    image.className = 'feature-cards-image';

    if (picture) {
      const img = picture.querySelector('img');
      if (img) {
        image.append(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
      } else {
        image.append(picture);
      }
      picture.remove();
    }

    const content = document.createElement('div');
    content.className = 'feature-cards-content';
    let textCellIndex = 0;

    [...row.children].forEach((cell) => {
      if (cell === imageCell && !cell.textContent.trim() && !cell.children.length) return;

      if (cell.querySelector('.feature-cards-cta-label')) {
        cell.classList.add('feature-cards-cta');
      } else if (cell.querySelector('h1, h2, h3, h4, h5, h6')) {
        cell.classList.add('feature-cards-title');
      } else {
        cell.classList.add(textCellIndex === 0 ? 'feature-cards-category' : 'feature-cards-title');
        textCellIndex += 1;
      }

      content.append(cell);
    });

    if (picture) cardLink.append(image);
    cardLink.append(content);
    item.append(cardLink);
    cards.append(item);
  });

  block.replaceChildren(cards);
}
