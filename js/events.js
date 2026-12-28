document.getElementById('eventForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!this.reportValidity()) return;

  const d = new FormData(this);
  const lines = [
    'CHILLI N SOY — NEW EVENT / FUNCTION ENQUIRY',
    '',
    `Customer name: ${d.get('name')}`,
    `Phone / WhatsApp: ${d.get('phone')}`,
    `Email: ${d.get('email') || 'Not provided'}`,
    `Event type: ${d.get('event')}`,
    `Preferred event date: ${d.get('date')}`,
    `Expected guests: ${d.get('guests')}`,
    `Preferred event time: ${d.get('time') || 'Not specified'}`,
    `Best time to call customer: ${d.get('callback') || 'Any convenient time'}`,
    `Additional requirements: ${d.get('details') || 'Not specified'}`,
    '',
    'ACTION REQUESTED: Please review this enquiry and call the customer to discuss availability, arrangements and pricing.',
    'This is an enquiry only, not a confirmed booking.'
  ];

  const message = encodeURIComponent(lines.join('\\n'));
  const url = 'https://wa.me/917004988571?text=' + message;
  const status = document.getElementById('eventMessage');
  status.textContent = 'Your event enquiry is ready in WhatsApp. Please tap Send to deliver it to the restaurant. The team can then call you.';
  window.open(url, '_blank', 'noopener');
});

// Prevent customers from selecting a date in the past.
const eventDate = document.getElementById('edate');
if (eventDate) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split('T')[0];
  eventDate.min = localToday;
}
