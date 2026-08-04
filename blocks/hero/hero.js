function normalizeHeroHeadings(container) {
  const headings = [
    ...container.querySelectorAll('h1, h2, h3, h4, h5, h6'),
  ];

  if (headings.length >= 2) {
    headings[0].classList.add('hero-title');

    headings.slice(1).forEach((heading) => {
      heading.classList.add('hero-subtitle');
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

  const content = document.createElement('div');
  content.className = 'hero-content';

  let imageRow;

  rows.forEach((row) => {
    const columns = [...row.children];

    const picture = row.querySelector('picture');

    if (picture) {
      imageRow = row;
      imageRow.classList.add('hero-image');
      return;
    }

    /*
     * New authoring structure:
     *
     * column[0] = field label
     * column[1] = actual authored content
     *
     * Example:
     *
     * Heading & Sub Heading | Polestar 3...
     * Description          | Description...
     * CTA                  | Discover...
     */

    if (columns.length < 2) {
      return;
    }

    const label = columns[0]?.textContent.trim().toLowerCase();
    const value = columns[1];

    if (!label || !value) {
      return;
    }

    /* =====================================================
       HEADING & SUB HEADING
       ===================================================== */

    if (label.includes('heading')) {
      const hasHeading = value.querySelector(
        'h1, h2, h3, h4, h5, h6',
      );

      if (!hasHeading) {
        return;
      }

      normalizeHeroHeadings(value);

      content.append(value);
      return;
    }

    /* =====================================================
       DESCRIPTION
       ===================================================== */

    if (label.includes('description')) {
      const description = value.querySelector('p');

      if (!description?.textContent.trim()) {
        return;
      }

      description.classList.add('hero-description');

      content.append(value);
      return;
    }

    /* =====================================================
       CTA
       ===================================================== */

    if (label.includes('cta')) {
      const existingLink = value.querySelector('a');

      if (!existingLink) {
        return;
      }

      const linkText = existingLink.textContent.trim();

      if (!linkText) {
        return;
      }

      existingLink.classList.add('hero-cta');

      existingLink.innerHTML = `
        <span>${linkText}</span>

        <span class="arrow-wrapper">

          <svg
            class="arrow arrow-current"
            viewBox="0 0 24 24"
            aria-hidden="true">

            <path
              d="M3 12H19"
              fill="none"
              stroke="currentColor"
              stroke-width="2">
            </path>

            <path
              d="M13 6L19 12L13 18"
              fill="none"
              stroke="currentColor"
              stroke-width="2">
            </path>

          </svg>

          <svg
            class="arrow arrow-next"
            viewBox="0 0 24 24"
            aria-hidden="true">

            <path
              d="M3 12H19"
              fill="none"
              stroke="currentColor"
              stroke-width="2">
            </path>

            <path
              d="M13 6L19 12L13 18"
              fill="none"
              stroke="currentColor"
              stroke-width="2">
            </path>

          </svg>

        </span>
      `;

      content.append(existingLink);
    }
  });

  /* =====================================================
     TEXT ONLY
     ===================================================== */

  if (!imageRow) {
    block.classList.add('text-only');
  }

  /* =====================================================
     FINAL STRUCTURE
     ===================================================== */

  if (imageRow) {
    block.replaceChildren(imageRow, content);
  } else {
    block.replaceChildren(content);
  }
}