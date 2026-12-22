/* Contact form: validation and delivery. The address and Web3Forms key live in data.js. */
(function () {
  var D = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var form = $('#contact-form'), status = $('.form-status');
  function check(input) {
    var msg = '', v = input.value.trim();
    if (!v) msg = 'Please fill this in.';
    else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'That email doesn’t look right.';
    else if (input.minLength > 0 && v.length < input.minLength) msg = 'Please write at least ' + input.minLength + ' characters.';
    input.closest('.field').classList.toggle('invalid', !!msg);
    input.nextElementSibling.textContent = msg;
    return !msg;
  }
  var fields = $$('input:not(.hp), textarea', form);
  fields.forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value) check(i); });
    i.addEventListener('input', function () { if (i.closest('.field').classList.contains('invalid')) check(i); });
  });
  var submitBtn = $('button[type=submit]', form);
  function showError(html) { status.innerHTML = html; status.className = 'form-status error'; }
  function mailLink(name, email, body) {
    return 'mailto:' + D.profile.email + '?subject=' + encodeURIComponent('Portfolio message from ' + name) +
      '&body=' + encodeURIComponent('From: ' + name + ' <' + email + '>\n\n' + body);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements._honey.value) return; // spam bot
    var ok = fields.filter(function (f) { return f.name !== '_honey'; }).map(check).every(Boolean);
    if (!ok) { status.textContent = 'Please fix the highlighted fields.'; status.className = 'form-status error'; return; }
    var name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), body = form.elements.message.value.trim();
    submitBtn.disabled = true; submitBtn.textContent = 'Sending…';
    status.textContent = ''; status.className = 'form-status';
    // Delivered straight to the inbox with no server: Web3Forms when an access key is set, otherwise FormSubmit.
    var data = new FormData(), url;
    if (D.profile.web3formsKey) {
      url = 'https://api.web3forms.com/submit';
      [['access_key', D.profile.web3formsKey], ['name', name], ['email', email], ['message', body], ['subject', 'New portfolio message from ' + name], ['from_name', 'Portfolio contact form'], ['replyto', email]]
        .forEach(function (kv) { data.append(kv[0], kv[1]); });
    } else {
      url = 'https://formsubmit.co/ajax/' + D.profile.email;
      [['name', name], ['email', email], ['message', body], ['_replyto', email], ['_subject', 'New portfolio message from ' + name], ['_template', 'table'], ['_captcha', 'false']]
        .forEach(function (kv) { data.append(kv[0], kv[1]); });
    }
    fetch(url, { method: 'POST', headers: { 'Accept': 'application/json' }, body: data
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (String(res.success) === 'true') {
        status.textContent = 'Thanks, ' + name + '! Your message was sent. I’ll reply to ' + email + ' soon.';
        status.className = 'form-status success';
        form.reset();
      } else if (/activat/i.test(res.message || '')) {
        showError('This form is waiting for a one-time activation by the site owner, so your message was not delivered yet. Please try again later or <a href="' + mailLink(name, email, body) + '">email me directly</a>.');
      } else {
        throw new Error(res.message || 'failed');
      }
    }).catch(function (err) {
      if (window.console) console.error('Contact form error:', err);
      var local = location.protocol === 'file:';
      showError((local ? 'Messages can only be sent from the live website, not from a file opened on your computer. ' : 'The message couldn’t be sent right now (' + esc((err && err.message) || 'network error') + '). ') +
        'You can <a href="' + mailLink(name, email, body) + '">email me directly</a> at ' + esc(D.profile.email) + '.');
    }).then(function () { submitBtn.disabled = false; submitBtn.textContent = 'Send message'; });
  });
})();
