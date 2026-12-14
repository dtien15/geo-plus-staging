import { SITE } from '../data/site.mjs';
import { BASE_PATH, LEAD_ENDPOINT } from '../data/deployment.mjs';

const escapeAttr = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/**
 * Popup tư vấn nhanh xuất hiện sau 5 giây trên từng trang (tối đa 1 lần/trang).
 * Tự động ghi nhận link trang hiện tại & nhu cầu dịch vụ để gửi kèm về đội Sales khi có endpoint.
 */
export function renderLeadPopup() {
  const endpoint = LEAD_ENDPOINT; // cung API CRM voi form /lien-he/ (docs/LEAD-API.md)
  const isLive = Boolean(endpoint);
  const brand = escapeAttr(SITE.brandName);

  return `
  <div class="glp-modal" id="geo-lead-popup" role="dialog" aria-modal="true" aria-labelledby="glp-title" hidden data-lead-endpoint="${escapeAttr(endpoint)}" data-form-live="${isLive ? 'true' : 'false'}" data-base-path="${escapeAttr(BASE_PATH)}">
    <div class="glp-scrim" data-glp-close aria-hidden="true"></div>
    <div class="glp-card" role="document">
      <div class="glp-scroll">
        <div class="glp-head">
          <div class="glp-head-copy">
            <p class="glp-kicker"><i aria-hidden="true"></i>TƯ VẤN NHANH ${brand}</p>
            <p class="glp-headline" id="glp-title">Nhận tư vấn <em>lộ trình GEO</em></p>
            <p class="glp-sub">Kiểm tra thương hiệu trên AI và nhận đề xuất ưu tiên cho website bạn.</p>
          </div>
          <button type="button" class="glp-close" data-glp-close aria-label="Đóng hộp thoại tư vấn">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>
          </button>
        </div>

        <form class="glp-form" id="glp-popup-form" novalidate>
        <input type="hidden" name="page_url" value="">
        <input type="hidden" name="page_path" value="">
        <input type="hidden" name="page_title" value="">
        <input type="hidden" name="detected_service" value="">

        <div class="glp-field">
          <label for="glp-name">Họ và tên <span class="glp-req" aria-hidden="true">*</span></label>
          <input id="glp-name" name="name" type="text" autocomplete="name" placeholder="Nguyễn Văn A" required aria-describedby="glp-name-err">
          <p class="glp-err" id="glp-name-err">Vui lòng nhập họ và tên.</p>
        </div>

        <div class="glp-field">
          <label for="glp-website">Website <span class="glp-req" aria-hidden="true">*</span></label>
          <input id="glp-website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="vidu.com" required aria-describedby="glp-website-err">
          <p class="glp-err" id="glp-website-err">Vui lòng nhập địa chỉ website hợp lệ, ví dụ vidu.com.</p>
        </div>

        <div class="glp-field">
          <label for="glp-email">Email <span class="glp-req" aria-hidden="true">*</span></label>
          <input id="glp-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="ban@congty.com" required aria-describedby="glp-email-err">
          <p class="glp-err" id="glp-email-err">Vui lòng nhập email hợp lệ.</p>
        </div>

        <button type="submit" class="glp-submit tbtn">Gửi thông tin tư vấn</button>

        <div class="glp-result" id="glp-result" role="status" hidden></div>

        <div class="glp-foot-actions">
          <button type="button" class="glp-snooze" data-glp-snooze>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.9 4.2A10.4 10.4 0 0 1 12 4c5.5 0 9.6 4.1 10.9 8-.5 1.5-1.4 2.9-2.5 4.1M14.1 14.1a3 3 0 0 1-4.2-4.2M3 3l18 18M6.6 6.6C4.6 8 3.2 9.9 2.1 12c1.3 3.9 5.4 8 10.9 8 1.9 0 3.7-.5 5.2-1.3"/></svg>
            <span>Tắt trong lần xem này</span>
          </button>
        </div>
      </form>
      </div>
    </div>
  </div>`;
}
