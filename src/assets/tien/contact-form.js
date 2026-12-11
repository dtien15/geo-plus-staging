// Form tư vấn (demo): chỉ kiểm tra dữ liệu phía trình duyệt, chưa kết nối database/backend.
(function () {
  var form = document.getElementById('lead-form');
  if (!form) return;

  var ok = document.getElementById('form-ok');
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var siteRe = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

  var phoneRe = /^(\+?84|0)\d{9}$/;
  var either = document.getElementById('either-err');

  // Họ tên bắt buộc; SĐT, email, website là tùy chọn nhưng nếu nhập thì phải đúng định dạng.
  var rules = {
    name: function (v) { return v.length >= 2; },
    phone: function (v) { return !v || phoneRe.test(v.replace(/[\s.\-()]/g, '')); },
    email: function (v) { return !v || emailRe.test(v); },
    website: function (v) { return !v || siteRe.test(v); }
  };

  function hasContact() {
    return form.elements.phone.value.trim() !== '' || form.elements.email.value.trim() !== '';
  }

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
      if (hasContact()) either.hidden = true;
      if (input.closest('.field').classList.contains('invalid')) check(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ok.classList.remove('show');
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input'));
    var bad = inputs.filter(function (i) { return !check(i); });
    var missing = !hasContact();
    either.hidden = !missing;
    if (bad.length) { bad[0].focus(); return; }
    if (missing) { form.elements.phone.focus(); return; }
    form.reset();
    ok.classList.add('show');
  });
})();
