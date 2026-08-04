function normalizeHeroHeadings(container) {
  const headings = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')];

  if (headings.length >= 2) {
    headings[0].classList.add('hero-title');
    headings[1].classList.add('hero-subtitle');

    headings.slice(2).forEach((h) => {
      h.classList.add('hero-subtitle');
    });

    return;
  }

  if (headings.length === 1) {
    const heading = headings[0];
    heading.classList.add('hero-title');

    const br = heading.querySelector('br');

    if (br) {
      const span = document.createElement('span');
      span.className = 'hero-subtitle-text';

      let next = br.nextSibling;

      while (next) {
        const node = next;
        next = next.nextSibling;
        span.appendChild(node);
      }

      br.after(span);
    }
  }
}

export default function decorate(block) {
  const rows = [...block.children];

  const hasImage = rows[0]?.querySelector('picture,img');

  let imageRow;
  let headingRow;
  let descriptionRow;
  let ctaRow;

  if (hasImage) {
    [imageRow, headingRow, descriptionRow, ctaRow] = rows;
  } else {
    [headingRow, descriptionRow, ctaRow] = rows;
    block.classList.add('text-only');
  }

  if (!headingRow || !descriptionRow || !ctaRow) {
    return;
  }

  // image wrapper
  if (imageRow) {
    imageRow.classList.add('hero-image');
  }

  

  // content wrapper
  const content = document.createElement('div');
  content.className = 'hero-content';

  content.append(headingRow);

  if (descriptionRow) {
  const description = descriptionRow.querySelector('p');

  if (description) {
    description.classList.add('hero-description');
  }
}

  content.append(descriptionRow);

  normalizeHeroHeadings(content);

  // CTA
  const paragraphs = [...ctaRow.querySelectorAll('p')];

  const label = paragraphs[0]?.textContent.trim() || 'Read more';
  const url = paragraphs[1]?.textContent.trim() || '#';

  const button = document.createElement('a');

  button.className = 'hero-cta';
  button.href = url.startsWith('http') ? url : `https://${url}`;

  button.innerHTML = `
      <span>${label}</span>

      <span class="arrow-wrapper">
          <svg class="arrow arrow-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12H19" fill="none" stroke="currentColor" stroke-width="2"></path>
              <path d="M13 6L19 12L13 18" fill="none" stroke="currentColor" stroke-width="2"></path>
          </svg>

          <svg class="arrow arrow-next" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12H19" fill="none" stroke="currentColor" stroke-width="2"></path>
              <path d="M13 6L19 12L13 18" fill="none" stroke="currentColor" stroke-width="2"></path>
          </svg>
      </span>
  `;

  content.append(button);

  if (imageRow) {
    block.replaceChildren(imageRow, content);
  } else {
    block.replaceChildren(content);
  }
}