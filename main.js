// main.js handles contact and booking form posts
async function postJSON(url, data) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  });
  return res.json();
}

// Contact form
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        name: contactForm.name.value,
        email: contactForm.email.value,
        phone: contactForm.phone.value,
        message: contactForm.message.value
      };
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Sending...';
      try {
        const res = await postJSON('/api/contact', data);
        alert(res.message || 'Message sent!');
        contactForm.reset();
      } catch (err) {
        alert('Error sending message.');
      } finally {
        btn.disabled = false; btn.textContent = 'Send Message';
      }
    });
  }

  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        fullName: bookingForm.fullName.value,
        email: bookingForm.email.value,
        phone: bookingForm.phone.value,
        service: bookingForm.service.value,
        date: bookingForm.date.value,
        notes: bookingForm.notes.value
      };
      const btn = bookingForm.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Requesting...';
      try {
        const res = await postJSON('/api/booking', data);
        alert(res.message || 'Booking sent!');
        bookingForm.reset();
      } catch (err) {
        alert('Error sending booking.');
      } finally {
        btn.disabled = false; btn.textContent = 'Request Booking';
      }
    });
  }
});
