// Logicmacs interactive site behavior
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
      const icon = menu.querySelector('span');
      if (icon) icon.textContent = isOpen ? '−' : '＋';
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        const icon = menu.querySelector('span');
        if (icon) icon.textContent = '＋';
      }
    });
  }

  // Contact enquiry form handler
  const form = document.getElementById('brief-form');
  let currentBrief = '';

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name') || '';
      const email = formData.get('email') || '';
      const company = formData.get('company') || '';
      const solution = formData.get('solution') || '';
      const details = formData.get('details') || '';

      currentBrief = `LOGICMACS LLP — PROJECT BRIEF\n---------------------------------------\nDate: ${new Date().toLocaleDateString()}\nClient Name: ${name}\nWork Email: ${email}\nOrganisation: ${company}\nProject Sector/Type: ${solution}\n\nPROJECT DETAILS & REQUIREMENTS:\n${details}\n---------------------------------------\nLogicmacs Business Contact: hello@logicmacs.com`;

      const resultContainer = document.getElementById('brief-result');
      const briefTextElement = document.getElementById('brief-text');
      const statusElement = document.getElementById('copy-status');

      if (briefTextElement) briefTextElement.textContent = currentBrief;
      if (resultContainer) resultContainer.hidden = false;
      if (statusElement) statusElement.textContent = '';

      // Update direct mailto link if present
      const directMailBtn = document.getElementById('send-email-brief');
      if (directMailBtn) {
        const subject = encodeURIComponent(`Project Brief: ${company} — ${solution}`);
        const body = encodeURIComponent(currentBrief);
        directMailBtn.href = `mailto:hello@logicmacs.com?subject=${subject}&body=${body}`;
      }

      resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Copy Brief action
    const copyBtn = document.getElementById('copy-brief');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const statusElement = document.getElementById('copy-status');
        try {
          await navigator.clipboard.writeText(currentBrief);
          if (statusElement) statusElement.textContent = '✓ Brief copied to clipboard!';
        } catch {
          if (statusElement) statusElement.textContent = 'Select brief text above to copy manually.';
        }
      });
    }

    // Download Brief file action
    const downloadBtn = document.getElementById('download-brief');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        const blob = new Blob([currentBrief], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'logicmacs-project-brief.txt';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }
  }
});
