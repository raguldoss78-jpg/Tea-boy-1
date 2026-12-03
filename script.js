document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }
  document.querySelectorAll('.year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const recipient = 'YOUR-EMAIL@example.com';
      const subject = encodeURIComponent('Tea boy website enquiry');
      const body = encodeURIComponent(
        'Name: ' + data.get('name') + '\n' +
        'Phone: ' + data.get('phone') + '\n' +
        'Email: ' + data.get('email') + '\n\n' +
        'Message:\n' + data.get('message')
      );
      window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
    });
  }
});
