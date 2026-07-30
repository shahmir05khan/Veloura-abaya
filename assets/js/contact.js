(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();

    var subject = 'Website enquiry from ' + name;
    var body = message + '\n\n— ' + name + ' (' + email + ')';
    var mailto = 'mailto:hello@veloura.abr?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    document.getElementById('form-status').textContent = 'Opening your email client to send this message…';
    window.location.href = mailto;
  });
})();
