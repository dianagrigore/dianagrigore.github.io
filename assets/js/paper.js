(() => {
  const videos = document.querySelectorAll('video[data-demo]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const manuallyPaused = new WeakSet();
  const visible = new Set();

  function update(video) {
    if (!visible.has(video) || document.hidden || video.closest('[hidden]')) {
      video.pause();
    } else if (!reducedMotion.matches && !manuallyPaused.has(video)) {
      video.play().catch(() => {});
    }
  }

  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const tablist = gallery.querySelector('[role="tablist"]');
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

    function select(index, focus = false) {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (!selected) {
          const video = panels[i].querySelector('video');
          visible.delete(video);
          video.pause();
        }
        panels[i].hidden = !selected;
      });
      gallery.querySelector('[data-scene-count]').textContent = String(index + 1).padStart(2, '0');
      if (focus) tabs[index].focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next !== undefined) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
    select(0);
    tablist.hidden = false;
  });

  const datasetControl = document.querySelector('[data-dataset-control]');
  if (datasetControl) {
    const picker = datasetControl.querySelector('select');
    const table = document.querySelector('.strategy-table');
    const narrow = window.matchMedia('(max-width: 760px)');
    let chosen = false;
    function showDataset(value) {
      picker.value = value;
      table.dataset.view = value;
      table.querySelectorAll('[data-dataset]').forEach(cell => {
        cell.hidden = value !== 'all' && cell.dataset.dataset !== value;
      });
    }
    picker.addEventListener('change', () => {
      chosen = true;
      showDataset(picker.value);
    });
    narrow.addEventListener('change', () => {
      if (!chosen) showDataset(narrow.matches ? 'movi' : 'all');
    });
    showDataset(narrow.matches ? 'movi' : 'all');
    datasetControl.hidden = false;
  }

  const copyButton = document.querySelector('[data-copy-citation]');
  if (copyButton && navigator.clipboard?.writeText) {
    const label = copyButton.querySelector('[data-copy-label]');
    const icon = copyButton.querySelector('.icon');
    const status = document.querySelector('[data-copy-status]');
    let reset;
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(document.querySelector('#citation').closest('section').querySelector('code').textContent);
        copyButton.setAttribute('data-copied', '');
        icon.classList.replace('icon-copy', 'icon-check');
        label.textContent = 'Copied';
        status.textContent = 'BibTeX copied to clipboard.';
      } catch {
        label.textContent = 'Copy failed';
        status.textContent = 'Could not copy the citation.';
      }
      reset = setTimeout(() => {
        copyButton.removeAttribute('data-copied');
        icon.classList.replace('icon-check', 'icon-copy');
        label.textContent = 'Copy BibTeX';
        status.textContent = '';
      }, 2400);
    });
  }

  const sectionLinks = Array.from(document.querySelectorAll('.section-nav a'));
  const headings = sectionLinks.map(link => document.querySelector(link.getAttribute('href')));
  function updateSection() {
    let active = 0;
    headings.forEach((heading, index) => {
      if (heading.getBoundingClientRect().top <= 130) active = index;
    });
    sectionLinks.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateSection, { passive: true });
  updateSection();

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      update(target);
    });
  }, { threshold: 0.25 });

  videos.forEach(video => {
    // A user pause persists when the demo scrolls back into view.
    video.addEventListener('pause', () => {
      if (visible.has(video) && !document.hidden && !reducedMotion.matches) {
        manuallyPaused.add(video);
      }
    });
    video.addEventListener('play', () => manuallyPaused.delete(video));
    observer.observe(video);
  });

  document.addEventListener('visibilitychange', () => videos.forEach(update));
  reducedMotion.addEventListener('change', () => {
    videos.forEach(video => reducedMotion.matches ? video.pause() : update(video));
  });
})();
