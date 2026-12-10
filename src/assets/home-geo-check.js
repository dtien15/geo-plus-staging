(() => {
 const form = document.querySelector('[data-geo-check]');
 if (!form) return;
 const boxes = [...form.querySelectorAll('.gx-chk-item input')];
 const box = form.querySelector('[data-check-result]');
 const todo = form.querySelector('[data-check-todo]');
 const contact = form.querySelector('[data-check-contact]');
 const base = contact.getAttribute('href');
 const level = (n, total) => n >= total - 1
  ? ['Khá sẵn sàng cho AI', 'Nền tảng đã khá đầy đủ. Nên kiểm tra thực tế bằng cách hỏi AI để biết thương hiệu có được nhắc tên và mô tả đúng không.']
  : n >= Math.ceil(total / 2)
   ? ['Cần cải thiện một số điểm', 'Website đã có một phần nền tảng. Xử lý các mục còn thiếu bên dưới để AI dễ đọc và trích dẫn hơn.']
   : ['Cần xử lý nền tảng trước', 'Website còn thiếu nhiều điều kiện cơ bản. Nên bắt đầu từ các mục bên dưới trước khi làm nội dung mới.'];
 form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const done = boxes.filter((b) => b.checked).length;
  const [title, text] = level(done, boxes.length);
  form.querySelector('[data-check-score]').textContent = `${done}/${boxes.length}`;
  form.querySelector('[data-check-level]').textContent = title;
  form.querySelector('[data-check-summary]').textContent = text;
  todo.textContent = '';
  const missing = boxes.filter((b) => !b.checked);
  if (!missing.length) {
   const li = document.createElement('li');
   li.textContent = 'Bạn đã đánh dấu đủ 8 điều kiện. Bước tiếp theo là kiểm tra thực tế trên các nền tảng AI.';
   todo.append(li);
  }
  missing.forEach((b) => {
   const li = document.createElement('li');
   li.append(document.createTextNode(b.dataset.fix + ' '));
   const a = document.createElement('a');
   a.href = b.dataset.href;
   a.textContent = b.dataset.link;
   li.append(document.createElement('br'), a);
   todo.append(li);
  });
  const site = form.querySelector('#chk-domain').value.trim();
  contact.setAttribute('href', site ? `${base}${base.includes('?') ? '&' : '?'}website=${encodeURIComponent(site)}` : base);
  box.hidden = false;
  box.focus();
 });
})();
