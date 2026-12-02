/**
 * Y. Jitesh Reddy — Portfolio Experience Scripts
 * Purpose: Smooth UI micro-interactions, peaceful filtering, dynamic time, and 1-click clipboard actions.
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Dynamic Year in Footer
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 1b. Seamless Continuous Tech Stack Marquee
  const marqueeTrack = document.getElementById('techMarqueeTrack');
  const marqueeGroup = document.getElementById('techMarqueeGroup');
  if (marqueeTrack && marqueeGroup) {
    const clone = marqueeGroup.cloneNode(true);
    clone.removeAttribute('id');
    clone.setAttribute('aria-hidden', 'true');
    marqueeTrack.appendChild(clone);
  }

  // 2. Sticky Header Elevation on Scroll
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 3. Hover-to-navigate without clicking ("land into them on hover")
  const scrollToTarget = (targetSelector) => {
    if (!targetSelector) return;
    try {
      const target = document.querySelector(targetSelector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (e) {
      // safe fallback
    }
  };

  // Header Navigation Items (Projects, Experience, Philosophy, Background, Brand, Contact)
  const headerLinks = document.querySelectorAll('.site-header .nav-link, .site-header .brand-signature, .site-header .btn-glass-nav');
  headerLinks.forEach(link => {
    let hoverTimer = null;
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      link.addEventListener('mouseenter', () => {
        hoverTimer = setTimeout(() => {
          scrollToTarget(href);
        }, 180);
      });
      link.addEventListener('mouseleave', () => {
        if (hoverTimer) clearTimeout(hoverTimer);
      });
    }
  });

  // 3b. Interactive Closed-to-Open Journal Diary (closed -> page1 -> page2 -> closed)
  const journalBook = document.getElementById('journalBook');
  const journalCover = document.getElementById('journalCover');
  const journalOpenShell = document.getElementById('journalOpenShell');
  const journalPage1 = document.getElementById('journalPage1');
  const journalPage2 = document.getElementById('journalPage2');
  const journalCue = document.getElementById('journalCue');
  const journalCueText = document.getElementById('journalCueText');
  const nextPageBtn = document.getElementById('nextPageBtn');
  const closeJournalBtn = document.getElementById('closeJournalBtn');

  let journalState = 'closed';

  const setJournalState = (nextState) => {
    if (!journalBook || !journalCover || !journalOpenShell || !journalPage1 || !journalPage2) return;
    journalState = nextState;
    journalBook.setAttribute('data-state', nextState);

    if (nextState === 'closed') {
      journalBook.classList.add('is-closed');
      journalCover.hidden = false;
      journalOpenShell.hidden = true;
      journalPage1.hidden = true;
      journalPage1.classList.remove('active');
      journalPage2.hidden = true;
      journalPage2.classList.remove('active');
      if (journalCueText) journalCueText.textContent = 'Click to open';
    } else if (nextState === 'page1') {
      journalBook.classList.remove('is-closed');
      journalCover.hidden = true;
      journalOpenShell.hidden = false;
      journalPage1.hidden = false;
      journalPage1.classList.add('active');
      journalPage2.hidden = true;
      journalPage2.classList.remove('active');
      if (journalCueText) journalCueText.textContent = 'Click for next page';
    } else if (nextState === 'page2') {
      journalBook.classList.remove('is-closed');
      journalCover.hidden = true;
      journalOpenShell.hidden = false;
      journalPage1.hidden = true;
      journalPage1.classList.remove('active');
      journalPage2.hidden = false;
      journalPage2.classList.add('active');
      if (journalCueText) journalCueText.textContent = 'Click to close journal';
    }
  };

  const advanceJournal = () => {
    if (journalState === 'closed') {
      setJournalState('page1');
    } else if (journalState === 'page1') {
      setJournalState('page2');
    } else {
      setJournalState('closed');
    }
  };

  if (journalCover) {
    journalCover.addEventListener('click', () => setJournalState('page1'));
    journalCover.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setJournalState('page1');
      }
    });
  }

  if (journalCue) {
    journalCue.addEventListener('click', advanceJournal);
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setJournalState('page2');
    });
  }

  if (closeJournalBtn) {
    closeJournalBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setJournalState('closed');
    });
  }

  if (journalPage1) {
    journalPage1.addEventListener('click', (e) => {
      if (!e.target.closest('button, a')) {
        setJournalState('page2');
      }
    });
  }

  if (journalPage2) {
    journalPage2.addEventListener('click', (e) => {
      if (!e.target.closest('a, button, .diary-mini-card')) {
        setJournalState('closed');
      }
    });
  }

  if (journalBook) {
    journalBook.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        advanceJournal();
      } else if (e.key === 'ArrowLeft') {
        if (journalState === 'page2') setJournalState('page1');
        else if (journalState === 'page1') setJournalState('closed');
      } else if (e.key === 'Escape' && journalState !== 'closed') {
        setJournalState('closed');
      }
    });
  }

  // 5. Active Nav Link Tracking with IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href').replace('#', '');
            if (href === currentId) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    });

    sections.forEach(sec => observer.observe(sec));
  }

  // 6. Copy-to-Clipboard with Serene Toast
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toastMessage.textContent = message;
    toast.classList.add('visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2800);
  };

  const copyButtons = document.querySelectorAll('.copy-email-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'mail4y.jitesh@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          // Fallback method
          const textArea = document.createElement('textarea');
          textArea.value = email;
          textArea.style.position = 'fixed';
          textArea.style.left = '-9999px';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          textArea.remove();
        }
        showToast(`Copied ${email} to clipboard!`);
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  });

});
