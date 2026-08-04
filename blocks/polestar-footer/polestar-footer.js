const ARROW_ICON = `
  <span class="arrow-wrapper">
    <svg class="arrow arrow-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12H19"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="square">
      </path>

      <path d="M13 6L19 12L13 18"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="square"
        stroke-linejoin="miter">
      </path>
    </svg>

    <svg class="arrow arrow-next" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12H19"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="square">
      </path>

      <path d="M13 6L19 12L13 18"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="square"
        stroke-linejoin="miter">
      </path>
    </svg>
  </span>
`;

const GLOBE = '/icons/globe.svg';

export default function decorate(block) {
  const columns = [...block.children];

  if (!columns.length) return;

  block.classList.add('footer-top');

  /* =====================================================
     NEWSLETTER
     ===================================================== */

  const newsletter = columns.shift();

  if (newsletter) {
    newsletter.classList.add('footer-newsletter');

    const button = newsletter.querySelector('a');

    if (button) {
      button.classList.add('footer-button');
      button.insertAdjacentHTML('beforeend', ARROW_ICON);
    }
  }

  /* =====================================================
     FOOTER NAVIGATION
     ===================================================== */

  const navWrapper = document.createElement('div');
  navWrapper.classList.add('footer-nav');

  columns.forEach((column) => {
    /*
     * One EDS column may contain multiple:
     *
     * h4
     * ul
     * h4
     * ul
     *
     * Therefore create one accordion column
     * for every heading/list pair.
     */

    const headings = [...column.querySelectorAll('h4')];

    headings.forEach((heading) => {
      let list = heading.nextElementSibling;

      /* Find UL belonging to current heading */

      while (list && list.tagName !== 'UL') {
        /*
         * If another heading appears before UL,
         * this heading has no list.
         */

        if (/^H[1-6]$/.test(list.tagName)) {
          list = null;
          break;
        }

        list = list.nextElementSibling;
      }

      if (!list) return;

      /* -----------------------------------------
         Create accordion column
         ----------------------------------------- */

      const navColumn = document.createElement('div');
      navColumn.classList.add('footer-nav-column');

      heading.classList.add('footer-accordion-heading');

      /* -----------------------------------------
         Create + / - icon
         ----------------------------------------- */

      const icon = document.createElement('span');

      icon.classList.add('footer-accordion-icon');
      icon.setAttribute('aria-hidden', 'true');

      heading.append(icon);

      /* -----------------------------------------
         Accessibility
         ----------------------------------------- */

      heading.setAttribute('role', 'button');
      heading.setAttribute('tabindex', '0');
      heading.setAttribute('aria-expanded', 'false');

      /* -----------------------------------------
         Accordion toggle
         ----------------------------------------- */

      const toggleAccordion = () => {
        /*
         * Accordion behaviour should only happen
         * on mobile.
         */

        if (!window.matchMedia('(max-width: 767px)').matches) {
          return;
        }

        const isOpen = navColumn.classList.toggle('is-open');

        heading.setAttribute(
          'aria-expanded',
          String(isOpen),
        );
      };

      /* Mouse */

      heading.addEventListener('click', toggleAccordion);

      /* Keyboard */

      heading.addEventListener('keydown', (event) => {
        if (
          event.key === 'Enter'
          || event.key === ' '
        ) {
          event.preventDefault();
          toggleAccordion();
        }
      });

      /* -----------------------------------------
         Move heading + list
         ----------------------------------------- */

      navColumn.append(heading);
      navColumn.append(list);

      navWrapper.append(navColumn);
    });

    /*
     * Original EDS column is empty/unnecessary
     * after moving h4 + ul groups.
     */

    column.remove();
  });

  /* Put navigation beside/after newsletter */

  newsletter.after(navWrapper);

  /* =====================================================
     GLOBAL LINK
     ===================================================== */

  const footerSection = block.closest(
    '.polestar-footer-container',
  );

  const globalLink = footerSection?.querySelector(
    '.default-content-wrapper a[title="Global"]',
  );

  if (globalLink) {
    globalLink.classList.add('footer-global');

    globalLink.innerHTML = `
      <img src="${GLOBE}" alt="">
      <span>Global</span>
    `;
  }
}