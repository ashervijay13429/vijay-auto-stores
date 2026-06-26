(function () {
  const productsToggles = document.querySelectorAll('.products-toggle');
  const CLOSE_DELAY_MS = 2000;
  let closeTimer = null;

  if (!productsToggles.length) {
    return;
  }

  function clearCloseTimer() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimer = window.setTimeout(() => {
      closeAllPopups();
      clearCloseTimer();
    }, CLOSE_DELAY_MS);
  }

  function closeAllPopups() {
    document.querySelectorAll('.products-popup.open').forEach((popup) => {
      popup.classList.remove('open');
      popup.setAttribute('aria-hidden', 'true');
    });

    document.querySelectorAll('.products-toggle').forEach((toggle) => {
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  function openPopup(toggle) {
    const popup = toggle.parentElement?.querySelector('.products-popup');

    if (!popup) {
      return;
    }

    clearCloseTimer();
    closeAllPopups();

    popup.classList.add('open');
    popup.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
  }

  productsToggles.forEach((toggle) => {
    const dropdown = toggle.closest('.nav-dropdown');
    const popup = toggle.parentElement?.querySelector('.products-popup');

    if (dropdown) {
      dropdown.addEventListener('mouseenter', () => clearCloseTimer());
      dropdown.addEventListener('mouseleave', (event) => {
        if (popup?.contains(event.relatedTarget)) {
          return;
        }

        scheduleClose();
      });
    }

    if (popup) {
      popup.addEventListener('mouseenter', () => clearCloseTimer());
      popup.addEventListener('mouseleave', (event) => {
        if (dropdown?.contains(event.relatedTarget)) {
          return;
        }

        scheduleClose();
      });
    }

    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();


      if (!popup) {
        return;
      }

      const shouldOpen = !popup.classList.contains('open');

      if (shouldOpen) {
        openPopup(toggle);
      } else {
        closeAllPopups();
      }
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;

    const isInsideToggle = Array.from(productsToggles).some((toggle) => toggle.contains(target));
    const isInsidePopup = Array.from(document.querySelectorAll('.products-popup')).some((popup) => popup.contains(target));

    if (!isInsideToggle && !isInsidePopup) {
      closeAllPopups();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllPopups();
    }
  });
})();
