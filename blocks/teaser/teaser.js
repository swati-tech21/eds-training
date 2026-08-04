export default function decorate(block) {
  block.classList.add('charging');

  const rows = [...block.children];

  const left = document.createElement('div');
  left.className = 'charging-left';

  const right = document.createElement('div');
  right.className = 'charging-right';

  /* =====================================================
     LARGE ARROW ICON
     ===================================================== */

  const icon = document.createElement('span');
  icon.className = 'charging-icon';

  icon.innerHTML = `
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true">

      <path
        d="M16 48L48 16"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"/>

      <path
        d="M20 16H48"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"/>

      <path
        d="M48 16V44"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"/>

    </svg>
  `;

  left.append(icon);

  /* =====================================================
     PROCESS AUTHORING ROWS
     ===================================================== */

  rows.forEach((row) => {
    const columns = [...row.children];

    /*
     * New authoring structure:
     *
     * Heading     | Charging
     * Description | Reduce home charging...
     * CTA         | Home charging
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
       HEADING
       ===================================================== */

    if (label.includes('heading')) {
      const heading = value.querySelector(
        'h1, h2, h3, h4, h5, h6',
      );

      if (!heading?.textContent.trim()) {
        return;
      }

      heading.classList.add('charging-title');

      left.append(value);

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

      description.classList.add('charging-description');

      right.append(value);

      return;
    }

    /* =====================================================
       CTA
       ===================================================== */

    if (label.includes('cta')) {
      const link = value.querySelector('a');

      if (!link) {
        return;
      }

      const linkText = link.textContent.trim();

      if (!linkText) {
        return;
      }

      link.classList.add('charging-cta');

      link.insertAdjacentHTML(
        'beforeend',
        `
          <span class="arrow-wrapper">

            <svg
              class="arrow arrow-current"
              viewBox="0 0 24 24"
              aria-hidden="true">

              <path
                d="M3 12H19"
                fill="none"
                stroke="currentColor"
                stroke-width="2"/>

              <path
                d="M13 6L19 12L13 18"
                fill="none"
                stroke="currentColor"
                stroke-width="2"/>

            </svg>

            <svg
              class="arrow arrow-next"
              viewBox="0 0 24 24"
              aria-hidden="true">

              <path
                d="M3 12H19"
                fill="none"
                stroke="currentColor"
                stroke-width="2"/>

              <path
                d="M13 6L19 12L13 18"
                fill="none"
                stroke="currentColor"
                stroke-width="2"/>

            </svg>

          </span>
        `,
      );

      right.append(link);
    }
  });

  /* =====================================================
     FINAL DOM
     ===================================================== */

  block.replaceChildren(left, right);
}