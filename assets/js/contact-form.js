// Form tư vấn (demo): chỉ kiểm tra dữ liệu phía trình duyệt, chưa kết nối database/backend.
(function () {
  var form = document.getElementById('lead-form');
  if (!form) return;

  var ok = document.getElementById('form-ok');
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var phoneRe = /^(\+?84|0)\d{9,10}$/;
  var siteRe = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

  var rules = {
    name: function (v) { return v.length >= 2; },
    website: function (v) { return siteRe.test(v); },
    contact: function (v) { return emailRe.test(v) || phoneRe.test(v.replace(/[\s.\-()]/g, '')); }
  };

  function check(input) {
    var good = rules[input.name](input.value.trim());
    input.closest('.field').classList.toggle('invalid', !good);
    input.setAttribute('aria-invalid', good ? 'false' : 'true');
    return good;
  }

  // Điền sẵn website khi đến từ ô "Nhập website" ở trang dịch vụ (?website=...)
  try {
    var pre = new URLSearchParams(location.search).get('website');
    if (pre) {
      var site = form.querySelector('#website');
      site.value = pre.trim().slice(0, 200);
      document.getElementById('name').focus();
    }
  } catch (err) { /* trình duyệt cũ: bỏ qua */ }

  Array.prototype.forEach.call(form.querySelectorAll('input'), function (input) {
    input.addEventListener('blur', function () { check(input); });
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('invalid')) check(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ok.classList.remove('show');
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input'));
    var bad = inputs.filter(function (i) { return !check(i); });
    if (bad.length) { bad[0].focus(); return; }
    form.reset();
    ok.classList.add('show');
  });
})();
