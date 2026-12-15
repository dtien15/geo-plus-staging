/* Popup tư vấn nhanh GEO PLUS:
 * - Bỏ qua trên /lien-he/ (trang đã có form chính ở đầu trang).
 * - Trang chủ: hiện khi khách đã cuộn >= 50% trang hoặc sau 45 giây, để khách đọc trước đã.
 * - Trang Dịch vụ / Bảng giá / Giải pháp: hiện sau 5 giây (mobile: 5 giây hoặc cuộn >= 30%).
 * - Trang Kiến thức / Case study: hiện sau 12 giây hoặc khi khách cuộn >= 45%.
 * - Tối đa 1 lần trên mỗi trang và tối đa 3 lần trong một lần truy cập (sessionStorage).
 * - Nút X / nền mờ / Esc = "để sau": nghỉ 2 trang tiếp theo (hoặc 5 phút) rồi mới được hiện lại.
 * - Nút "Không hiện lại": ẩn 30 ngày trên toàn website (localStorage), kể cả khi khách đóng tab rồi quay lại.
 * - Gửi form thành công: ẩn 1 năm (bản chạy thử chưa gửi thật: 7 ngày).
 * - Điện thoại: không hiện ở trang đầu tiên của lần truy cập (trang khách vừa vào từ Google).
 * - Tự động đính kèm link trang khách đứng + nhu cầu dịch vụ vào payload gửi về đội Sales.
 */
(() => {
  const modal = document.getElementById('geo-lead-popup');
  const form = document.getElementById('glp-popup-form');
  if (!modal || !form) return;

  const SUBMIT_SNOOZE_KEY = 'geo_lead_popup_submitted_until';
  const NEVER_KEY = 'geo_lead_popup_never_until';
  const VISIT_KEY = 'geo_lead_popup_visit';
  const DAY_MS = 24 * 60 * 60 * 1000;
  const SEVEN_DAYS_MS = 7 * DAY_MS;
  const NEVER_MS = 30 * DAY_MS;
  const SUBMITTED_MS = 365 * DAY_MS;
  const MAX_SHOWS_PER_VISIT = 3;
  const REST_PAGES_AFTER_CLOSE = 2;
  const REST_MS_AFTER_CLOSE = 5 * 60 * 1000;

  const basePath = (modal.dataset.basePath || '').replace(/\/+$/, '');
  const endpoint = (modal.dataset.leadEndpoint || '').trim();
  // API đang trỏ về máy nội bộ mà trang chạy trên mạng: khách không gửi được, phải nói thật.
  const isLocal = (host) => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host);
  const isTrialEndpoint = /^https?:\/\/(localhost|127\.0\.0\.1)([:/]|$)/.test(endpoint) && !isLocal(window.location.hostname);
  const isFormLive = modal.dataset.formLive === 'true' && Boolean(endpoint);

  const nameInput = form.querySelector('#glp-name');
  const websiteInput = form.querySelector('#glp-website');
  const emailInput = form.querySelector('#glp-email');
  const resultBox = document.getElementById('glp-result');

  const urlHidden = form.querySelector('input[name="page_url"]');
  const pathHidden = form.querySelector('input[name="page_path"]');
  const titleHidden = form.querySelector('input[name="page_title"]');
  const serviceHidden = form.querySelector('input[name="detected_service"]');

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const siteRe = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

  let shownOnPage = false;
  let lastFocus = null;
  let openTimer = 0;
  let scrollHandler = null;

  function readNum(storage, key) {
    try {
      const n = Number(storage.getItem(key) || 0);
      return Number.isFinite(n) ? n : 0;
    } catch (_err) {
      return 0;
    }
  }

  function writeNum(storage, key, value) {
    try {
      storage.setItem(key, String(value));
    } catch (_err) { /* bỏ qua nếu trình duyệt chặn storage */ }
  }

  function snoozeAfterSubmit(ms) {
    writeNum(window.localStorage, SUBMIT_SNOOZE_KEY, Date.now() + ms);
  }

  function neverShowAgain() {
    writeNum(window.localStorage, NEVER_KEY, Date.now() + NEVER_MS);
  }

  // Trạng thái trong một lần truy cập: số trang đã xem, số lần popup đã hiện, lần đóng gần nhất.
  function readVisit() {
    try {
      const v = JSON.parse(window.sessionStorage.getItem(VISIT_KEY) || '{}');
      return { pages: v.pages | 0, shows: v.shows | 0, closePage: v.closePage | 0, closeAt: Number(v.closeAt) || 0 };
    } catch (_err) {
      return { pages: 0, shows: 0, closePage: 0, closeAt: 0 };
    }
  }

  function writeVisit(v) {
    try {
      window.sessionStorage.setItem(VISIT_KEY, JSON.stringify(v));
    } catch (_err) { /* bỏ qua nếu trình duyệt chặn storage */ }
  }

  const visit = readVisit();
  visit.pages += 1;
  writeVisit(visit);
  const pageIndex = visit.pages;

  function isSuppressed() {
    const now = Date.now();
    if (now < readNum(window.localStorage, SUBMIT_SNOOZE_KEY)) return true;
    if (now < readNum(window.localStorage, NEVER_KEY)) return true;
    const v = readVisit();
    if (v.shows >= MAX_SHOWS_PER_VISIT) return true;
    if (v.closeAt) {
      const restedPages = pageIndex - v.closePage > REST_PAGES_AFTER_CLOSE;
      const restedTime = pageIndex > v.closePage && now - v.closeAt >= REST_MS_AFTER_CLOSE;
      if (!restedPages && !restedTime) return true;
    }
    return false;
  }

  function recordShow() {
    const v = readVisit();
    v.shows += 1;
    writeVisit(v);
  }

  function recordClose() {
    const v = readVisit();
    v.closePage = pageIndex;
    v.closeAt = Date.now();
    writeVisit(v);
  }

  function normalizeRoutePath(pathname) {
    let p = pathname || '/';
    if (basePath && p.startsWith(basePath)) {
      p = p.slice(basePath.length) || '/';
    }
    return p;
  }

  const currentRoute = normalizeRoutePath(window.location.pathname);
  // Trang /lien-he/ đã có biểu mẫu tư vấn chính ở đầu trang -> không tự bật popup
  if (currentRoute === '/lien-he/' || currentRoute === '/lien-he') return;

  function detectServiceFromRoute(route) {
    if (route.startsWith('/dich-vu-geo/audit-ai-visibility') || route.startsWith('/bang-gia-geo/audit-ai-visibility')) {
      return 'Audit AI Visibility';
    }
    if (route.startsWith('/dich-vu-geo/goi-geo-tron-goi') || route.startsWith('/bang-gia-geo/goi-geo-tron-goi')) {
      return 'Gói GEO trọn gói';
    }
    if (route.startsWith('/dich-vu-geo/toi-uu-noi-dung-cho-ai')) {
      return 'Tối ưu nội dung cho AI';
    }
    if (route.startsWith('/dich-vu-geo/schema-entity')) {
      return 'Tối ưu kỹ thuật GEO (Schema & Entity)';
    }
    if (route.startsWith('/giai-phap-theo-nganh')) {
      return 'Giải pháp GEO theo ngành';
    }
    if (route.startsWith('/bang-gia-geo')) {
      return 'Nhận báo giá dịch vụ GEO';
    }
    return 'Tư vấn tổng thể dịch vụ GEO';
  }

  function syncPageContext() {
    const route = normalizeRoutePath(window.location.pathname);
    const detected = detectServiceFromRoute(route);
    const h1 = document.querySelector('main h1');
    const pageTitle = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : document.title;

    if (urlHidden) urlHidden.value = window.location.href;
    if (pathHidden) pathHidden.value = route;
    if (titleHidden) titleHidden.value = pageTitle;
    if (serviceHidden) serviceHidden.value = detected;

    return {
      pageUrl: window.location.href,
      pagePath: route,
      pageTitle,
      detectedService: detected,
    };
  }

  function validateField(el) {
    const field = el.closest('.glp-field');
    if (!field) return true;
    const val = el.value.trim();
    let ok = true;

    if (el.name === 'name') {
      ok = val.length >= 2;
    } else if (el.name === 'website') {
      ok = siteRe.test(val);
    } else if (el.name === 'email') {
      ok = emailRe.test(val);
    }

    field.classList.toggle('is-invalid', !ok);
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }

  [nameInput, websiteInput, emailInput].forEach((input) => {
    if (!input) return;
    input.addEventListener('blur', () => {
      if (input.dataset.dirty === '1' || input.value.trim().length > 0) {
        validateField(input);
      }
    });
    input.addEventListener('input', () => {
      input.dataset.dirty = '1';
      if (input.closest('.glp-field')?.classList.contains('is-invalid')) {
        validateField(input);
      }
    });
  });

  function clearTriggers() {
    if (openTimer) {
      window.clearTimeout(openTimer);
      openTimer = 0;
    }
    if (scrollHandler) {
      window.removeEventListener('scroll', scrollHandler);
      scrollHandler = null;
    }
  }

  function openPopup() {
    if (shownOnPage || !modal.hidden || isSuppressed()) {
      clearTriggers();
      return;
    }
    if (
      document.documentElement.classList.contains('nav-lock') ||
      (document.activeElement && document.activeElement.closest && document.activeElement.closest('form'))
    ) {
      if (openTimer) window.clearTimeout(openTimer);
      openTimer = window.setTimeout(tryOpenWhenVisible, 1500);
      return;
    }

    shownOnPage = true;
    clearTriggers();
    recordShow();

    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    syncPageContext();
    modal.hidden = false;
    document.documentElement.classList.add('glp-lock');

    window.requestAnimationFrame(() => {
      if (nameInput && typeof nameInput.focus === 'function') {
        nameInput.focus({ preventScroll: true });
      }
    });
  }

  function closePopup() {
    if (modal.hidden) return;
    recordClose();
    modal.hidden = true;
    document.documentElement.classList.remove('glp-lock');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  }

  modal.querySelectorAll('[data-glp-close]').forEach((el) => {
    el.addEventListener('click', closePopup);
  });

  modal.querySelectorAll('[data-glp-snooze]').forEach((el) => {
    el.addEventListener('click', () => {
      neverShowAgain();
      closePopup();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      e.preventDefault();
      closePopup();
    }
  });

  function renderResult(ok, html) {
    if (!resultBox) return;
    resultBox.classList.toggle('is-error', !ok);
    resultBox.innerHTML = html;
    resultBox.hidden = false;
  }

  function escapeText(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (resultBox) resultBox.hidden = true;

    const checks = [nameInput, websiteInput, emailInput].filter(Boolean);
    const bad = checks.filter((el) => !validateField(el));
    if (bad.length) {
      bad[0].focus();
      return;
    }

    const ctx = syncPageContext();
    // Tên trường theo docs/LEAD-API.md (cùng API với form /lien-he/).
    const payload = {
      name: nameInput.value.trim(),
      website: websiteInput.value.trim(),
      email: emailInput.value.trim(),
      source: 'website-popup',
      need: ctx.detectedService,
      page_url: ctx.pageUrl,
      submitted_at: new Date().toISOString(),
    };

    if (isFormLive) {
      const submitBtn = form.querySelector('.glp-submit');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        snoozeAfterSubmit(SUBMITTED_MS);
        renderResult(
          true,
          `<strong>Đã gửi thông tin tư vấn</strong>Thông tin cho website <b>${escapeText(payload.website)}</b> cùng link trang bạn đang xem đã được chuyển tới đội ngũ phụ trách.`
        );
        form.reset();
        [nameInput, websiteInput, emailInput].forEach((i) => { if (i) delete i.dataset.dirty; });
      } catch (_err) {
        renderResult(
          false,
          isTrialEndpoint
            ? '<strong>Thông tin chưa được gửi</strong>Website đang chạy thử và chưa nối với hệ thống nhận yêu cầu.'
            : '<strong>Chưa gửi được thông tin</strong>Vui lòng thử lại sau ít phút.'
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    snoozeAfterSubmit(SEVEN_DAYS_MS);
    renderResult(
      true,
      `<strong>Thông tin hợp lệ (bản thử nghiệm, chưa gửi đi)</strong>Nhu cầu tại trang này: <b>${escapeText(payload.need)}</b><br>Dữ liệu thông báo Sales sẽ đính kèm đúng link trang khách đứng:<code>${escapeText(payload.page_url)}</code>`
    );
  });

  const isMobile = window.innerWidth <= 760;
  // Điện thoại: không chặn màn hình ở trang đầu tiên khách vừa vào.
  if (isMobile && pageIndex === 1) return;
  if (isSuppressed()) return;

  const isEditorialPage = currentRoute.startsWith('/kien-thuc') || currentRoute.startsWith('/case-study');
  const isHomePage = currentRoute === '/';
  const delayMs = isHomePage ? 45000 : isEditorialPage ? 12000 : 5000;
  const scrollRatioTrigger = isHomePage ? 0.5 : isEditorialPage ? 0.45 : isMobile ? 0.3 : 0;

  function tryOpenWhenVisible() {
    if (shownOnPage || isSuppressed()) {
      clearTriggers();
      return;
    }
    if (document.hidden) {
      const onVisible = () => {
        if (!document.hidden && !shownOnPage) {
          document.removeEventListener('visibilitychange', onVisible);
          openPopup();
        }
      };
      document.addEventListener('visibilitychange', onVisible);
      return;
    }
    openPopup();
  }

  function armTriggers() {
    if (shownOnPage || isSuppressed()) return;
    clearTriggers();
    openTimer = window.setTimeout(tryOpenWhenVisible, delayMs);

    if (scrollRatioTrigger > 0) {
      scrollHandler = () => {
        if (shownOnPage) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll <= 0) return;
        const ratio = (window.scrollY || document.documentElement.scrollTop) / maxScroll;
        if (ratio >= scrollRatioTrigger) {
          tryOpenWhenVisible();
        }
      };
      window.addEventListener('scroll', scrollHandler, { passive: true });
    }
  }

  armTriggers();

  window.addEventListener('pagehide', clearTriggers);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && !shownOnPage) {
      armTriggers();
    }
  });
})();
