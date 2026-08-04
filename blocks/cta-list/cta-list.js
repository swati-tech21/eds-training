export default function decorate(block) {
  [...block.children].forEach((item) => {
    const existingLink = item.querySelector('a');
    if (!existingLink) {
      return;
    }

    const text = existingLink.innerHTML.trim();
    if (!text) {
      return;
    }

    existingLink.classList.add('cta-item');

    existingLink.innerHTML = `
      <span class="cta-text">${text}</span>

      <svg
        class="cta-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        role="presentation">
        <polyline
          points="8,4 16,12 8,20"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
        </polyline>
      </svg>
    `;

    item.replaceWith(existingLink);
  });
}