(() => {
  const modal = document.getElementById('eventModal');
  if (!modal) return;
  const close = () => {
    modal.hidden = true;
    document.body.classList.remove('event-modal-open');
    try { sessionStorage.setItem('chilliEventPromptDismissed', '1'); } catch (_) {}
  };
  modal.querySelectorAll('[data-event-dismiss]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
  let alreadyDismissed = false;
  try { alreadyDismissed = sessionStorage.getItem('chilliEventPromptDismissed') === '1'; } catch (_) {}
  if (!alreadyDismissed) {
    window.setTimeout(() => {
      modal.hidden = false;
      document.body.classList.add('event-modal-open');
      modal.querySelector('.event-modal-close')?.focus();
    }, 5000);
  }
})();
