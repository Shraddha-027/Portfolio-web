(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');
  const year = document.querySelector('#current-year');
  const tabs = document.querySelectorAll('.computer-tab');
  const panels = document.querySelectorAll('.computer-panel');
  const chatForm = document.querySelector('#chat-form');
  const chatInput = document.querySelector('#chat-input');
  const chatLog = document.querySelector('#chat-log');

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        navigation.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selectedPanel = tab.dataset.panel;

      tabs.forEach((item) => {
        const isSelected = item === tab;
        item.classList.toggle('is-active', isSelected);
        item.setAttribute('aria-selected', String(isSelected));
      });

      panels.forEach((panel) => {
        const isSelected = panel.id === `panel-${selectedPanel}`;
        panel.classList.toggle('is-active', isSelected);
        panel.hidden = !isSelected;
      });
    });
  });

  if (chatForm && chatInput && chatLog) {
    chatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const question = chatInput.value.trim();
      if (!question) return;

      const reply = getGuideReply(question);
      appendMessage('You', question);
      appendMessage('Guide', reply);
      chatInput.value = '';
      chatLog.scrollTop = chatLog.scrollHeight;
    });
  }

  function appendMessage(author, message) {
    const line = document.createElement('p');
    const name = document.createElement('strong');
    name.textContent = `${author}:`;
    line.append(name, ` ${message}`);
    chatLog.append(line);
  }

  function getGuideReply(question) {
    const normalized = question.toLowerCase();
    if (normalized.includes('sports')) return 'The Sports Website is a reader-friendly sports news experience. You can open its live demo or GitHub link in the Projects folder.';
    if (normalized.includes('cafe') || normalized.includes('internet')) return 'Internet Cafe is a web project presenting an internet cafe in a straightforward, approachable way. Its GitHub link is in the Projects folder.';
    if (normalized.includes('assignment')) return 'The Assignments folder links to Shraddha’s coursework and hands-on web development exercises on GitHub.';
    if (normalized.includes('about') || normalized.includes('shraddha') || normalized.includes('who')) return 'Shraddha Bhakre is a web developer who builds clear, engaging web experiences and learns continuously through practical projects.';
    return 'I can help with information about Shraddha, the Sports Website, Internet Cafe, or Assignments. Try asking about one of those.';
  }
})();
