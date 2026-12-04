import { SITE, GEO_SERVICES, isLiveHref } from '../data/site.mjs';
import { PRICING_PACKAGES, SPECIALIZED_SERVICE_PRICING } from '../data/pricing.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildFaqSchema,
} from '../components/layout.mjs';
import { TIEN_SPRITE } from './tien-assets.mjs';

/* Trang /dich-vu-geo/: cung giao dien voi trang Audit / Lien he (audit.css + site.css).
   #audit-ai-visibility la loi vao Audit duoc Trang chu tro toi. */

const brand = SITE.brandName;
const AUDIT = GEO_SERVICES.find((s) => s.slug === 'audit-ai-visibility');
const FULL = GEO_SERVICES.find((s) => s.slug === 'goi-geo-tron-goi');
const SPECIALIZED = GEO_SERVICES.filter((s) => !s.hasSeparatePricePage);
const AUDIT_PKG = PRICING_PACKAGES.find((p) => p.id === 'audit-ai-visibility');
const FULL_PKG = PRICING_PACKAGES.find((p) => p.id === 'goi-geo-tron-goi');

const SERVICE_ICON = {
  'audit-ai-visibility': 'i-chat',
  'goi-geo-tron-goi': 'i-layers',
  'toi-uu-noi-dung-cho-ai': 'i-doc',
  'schema-entity': 'i-code',
  'llms-txt-crawl-ai': 'i-bot',
  'digital-pr-brand-mentions': 'i-net',
  'theo-doi-trich-dan-ai': 'i-radar',
};

const SHORT_SERVICE_DESC = {
  'audit-ai-visibility': 'Đo tỷ lệ AI nhắc tên thương hiệu, tìm rào cản crawl, schema và nội dung, kèm lộ trình sửa.',
  'goi-geo-tron-goi': 'Triển khai trọn bộ kỹ thuật cho AI crawler, cấu trúc nội dung, schema và entity, nội dung trích dẫn trong 90 ngày.',
  'toi-uu-noi-dung-cho-ai': 'Viết lại trang chính theo kiểu trả lời thẳng câu hỏi 40–60 từ, thêm bảng dữ liệu, nguồn và tác giả.',
  'schema-entity': 'Chuẩn hóa JSON-LD và thông tin thực thể để AI nhận diện đúng thương hiệu, dịch vụ và bảng giá.',
  'llms-txt-crawl-ai': 'Thiết lập llms.txt, robots.txt và HTML sạch để GPTBot, PerplexityBot đọc trọn nội dung.',
  'digital-pr-brand-mentions': 'Tăng số nguồn uy tín như báo ngành, thư mục doanh nghiệp nhắc tên thương hiệu.',
  'theo-doi-trich-dan-ai': 'Đo tỷ lệ được nhắc tên trên ChatGPT, Perplexity, AI Overviews mỗi tháng và đề xuất điều chỉnh.',
};

/* Bang goi y: van de khach gap -> dich vu phu hop */
const NEEDS = [
  ['Chưa biết AI có nhắc đến thương hiệu không', 'audit-ai-visibility'],
  ['Muốn triển khai GEO đầy đủ, có người làm thay', 'goi-geo-tron-goi'],
  ['AI crawler bị chặn hoặc không đọc được website', 'llms-txt-crawl-ai'],
  ['Có nhiều bài viết nhưng AI không trích dẫn', 'toi-uu-noi-dung-cho-ai'],
  ['AI nói sai tên, dịch vụ hoặc giá của bạn', 'schema-entity'],
  ['Đối thủ được báo chí, diễn đàn nhắc nhiều hơn', 'digital-pr-brand-mentions'],
  ['Cần số liệu để biết GEO có hiệu quả không', 'theo-doi-trich-dan-ai'],
];

const SERVICES_HUB_FAQS = [
  {
    question: 'Nên chọn Audit AI Visibility hay Gói GEO trọn gói trước?',
    answer:
      'Nên bắt đầu với Audit AI Visibility để đo hiện trạng hiển thị và phát hiện lỗi crawl AI, schema trước khi triển khai Gói GEO trọn gói. Gói trọn gói đã bao gồm một lượt audit đầu kỳ.',
  },
  {
    question: 'Có thể thuê lẻ từng hạng mục không?',
    answer:
      'Có. Nếu đã có đội nội dung hoặc kỹ thuật, bạn có thể thuê riêng tối ưu nội dung cho AI, schema và entity, llms.txt và crawl AI, digital PR hoặc theo dõi trích dẫn AI với mức phí cố định.',
  },
  {
    question: 'Gói GEO trọn gói gồm những gì?',
    answer: `${FULL_PKG.whatWeDo.join('. ')}.`,
  },
  {
    question: 'Bao lâu thì thấy kết quả?',
    answer:
      'Cải thiện crawl AI thường ghi nhận sau 2–4 tuần; tần suất trích dẫn thương hiệu ổn định sau 60–90 ngày.',
  },
];

const CHECK = '<svg aria-hidden="true"><use href="#i-check"/></svg>';
const ARROW = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';

function checkList(items) {
  return `<ul class="svc-list">${items.map((t) => `<li>${CHECK}<span>${escapeHtml(t)}</span></li>`).join('')}</ul>`;
}

function serviceName(service) {
  return isLiveHref(service.href)
    ? `<a href="${escapeHtml(service.href)}">${escapeHtml(service.name)}</a>`
    : escapeHtml(service.name);
}

function renderServiceCard(service, { feat = false, from = false, price, unit, list }) {
  const live = isLiveHref(service.href);
  return `
        <article class="svc${feat ? ' feat' : ''}${live ? ' link' : ''} reveal">
          <div class="svc-top"><span class="svc-ic"><svg aria-hidden="true"><use href="#${SERVICE_ICON[service.slug]}"/></svg></span><span class="svc-tag">${escapeHtml(service.priorityTag)}</span></div>
          <h3>${serviceName(service)}</h3>
          <p>${escapeHtml(SHORT_SERVICE_DESC[service.slug] || service.shortDesc)}</p>
          ${list ? checkList(list) : ''}
          <div class="svc-foot"><span>${from ? '<small>Từ</small> ' : ''}<b>${escapeHtml(price)}</b> <small>${escapeHtml(unit)}</small></span>${live ? `<span class="svc-go">Xem dịch vụ ${ARROW}</span>` : ''}</div>
        </article>`;
}

export function renderServicesHubPage() {
  const auditLive = isLiveHref(AUDIT.href);

  const mainCardsHtml = [
    renderServiceCard(AUDIT, { feat: true, price: AUDIT_PKG.price, unit: AUDIT_PKG.unit, list: AUDIT_PKG.outcomes.slice(0, 3) }),
    renderServiceCard(FULL, { feat: false, price: FULL_PKG.price, unit: FULL_PKG.unit, list: FULL_PKG.outcomes.slice(0, 3) }),
  ].join('');

  const specializedCardsHtml = SPECIALIZED.map((service) => {
    const info = SPECIALIZED_SERVICE_PRICING[service.slug] || {};
    return renderServiceCard(service, { from: true, price: info.price, unit: info.unit });
  }).join('');

  const roadSteps = [
    ['audit-ai-visibility', 'Tuần 1', 100, 'done'],
    ['llms-txt-crawl-ai', 'Tuần 2', 100, 'done'],
    ['schema-entity', 'Tuần 3–4', 70, 'run'],
    ['toi-uu-noi-dung-cho-ai', 'Tuần 4–10', 40, ''],
    ['digital-pr-brand-mentions', 'Tuần 6–12', 15, ''],
    ['theo-doi-trich-dan-ai', 'Hằng tháng', 8, ''],
  ]
    .map(([slug, when, pct, state]) => {
      const service = GEO_SERVICES.find((s) => s.slug === slug);
      return `<li class="${state}"><span class="dot">${state === 'done' ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</span><div><b>${escapeHtml(service.name)}</b><small>${when}</small></div><span class="rm-bar"><i style="--v:${pct}%"></i></span></li>`;
    })
    .join('\n            ');

  const needsHtml = NEEDS.map(([need, slug]) => {
    const service = GEO_SERVICES.find((s) => s.slug === slug);
    return `<tr><th scope="row">${escapeHtml(need)}</th><td class="hi">${serviceName(service)}</td></tr>`;
  }).join('\n              ');

  const faqHtml = SERVICES_HUB_FAQS.map(
    (item, i) => `
        <details class="reveal"${i === 0 ? ' open' : ''}>
          <summary>${escapeHtml(item.question)}</summary>
          <div class="a">${escapeHtml(item.answer)}</div>
        </details>`
  ).join('');

  const content = `<div class="tp">
${TIEN_SPRITE}

  <!-- ============ HERO ============ -->
  <section class="thero compact" aria-labelledby="h1">
    <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
    <div class="wrap">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="tag"><i></i>${GEO_SERVICES.length} hạng mục · ${escapeHtml(brand)}</span>
          <h1 id="h1">Dịch vụ GEO <span class="hl">cho doanh nghiệp<svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C90 4 260 2 396 10"/></svg></span></h1>
          <p class="sub">Từ kiểm tra hiện trạng, mở đường cho AI crawler, chuẩn hóa schema và entity, viết nội dung dễ trích dẫn đến theo dõi kết quả: mọi việc để ChatGPT, Google AI Overviews, Perplexity và Gemini nhắc tên bạn.</p>
          <div class="hero-actions">
            <a class="tbtn" href="/lien-he/">Nhận tư vấn / báo giá ${ARROW}</a>
            <a class="tbtn line" href="#audit-ai-visibility">Bắt đầu với Audit</a>
          </div>
        </div>

        <div class="rmap" aria-hidden="true">
          <div class="rm-top"><div><b>Lộ trình GEO</b><small>vidu.com · 90 ngày</small></div><span class="rp-badge">MẪU</span></div>
          <ol class="rm-steps">
            ${roadSteps}
          </ol>
          <div class="rm-foot"><span>Tỉ lệ được AI nhắc tên</span><b>31% → 46%</b></div>
          <div class="rm-float"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>GPTBot đã đọc được website</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ LỐI VÀO AUDIT ============ -->
  <section class="summary" id="audit-ai-visibility" aria-labelledby="h-audit">
    <div class="wrap">
      <div class="spot reveal">
        <div class="spot-main">
          <span class="answer-label"><i></i>Bắt đầu từ đây</span>
          <h2 id="h-audit">Audit AI Visibility</h2>
          <p>Trước khi đầu tư GEO, hãy biết thương hiệu đang được AI nhắc ở đâu và vì sao chưa. Audit kiểm tra sáu nhóm yếu tố:</p>
          ${checkList([
            'Hiện diện trên ChatGPT, AI Overviews, Perplexity, Gemini',
            'Khả năng crawl của AI (robots.txt, llms.txt)',
            'Nội dung dễ được trích dẫn',
            'Schema và entity',
            'Brand mention bên ngoài',
            'So sánh với đối thủ',
          ])}
          <div class="spot-acts">
            ${auditLive ? `<a class="tbtn" href="${escapeHtml(AUDIT.href)}">Xem dịch vụ Audit ${ARROW}</a>` : ''}
            <a class="tbtn line" href="/lien-he/">Nhận báo giá audit</a>
          </div>
        </div>
        <div class="spot-side">
          <div class="spot-price"><small>Chi phí</small><b>${escapeHtml(AUDIT_PKG.price)}</b><span>${escapeHtml(AUDIT_PKG.unit)}</span></div>
          <small>Bạn nhận được</small>
          <ol>
            <li>Báo cáo AI Visibility trên 4 nền tảng</li>
            <li>Danh sách vấn đề theo mức ưu tiên</li>
            <li>Lộ trình hành động 30–90 ngày</li>
          </ol>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ DANH MỤC ============ -->
  <section class="sec" id="danh-muc" aria-labelledby="h-danh-muc">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Danh mục</b>${GEO_SERVICES.length} dịch vụ GEO</span>
          <h2 id="h-danh-muc">2 gói trọng tâm và <em>${SPECIALIZED.length} dịch vụ chuyên sâu</em></h2>
        </div>
        <p>Chọn gói để có người làm trọn bộ, hoặc thuê riêng hạng mục bạn còn thiếu. Giá dưới đây là mức khởi điểm.</p>
      </div>
      <div class="svc-grid two">
        ${mainCardsHtml}
      </div>
      <div class="svc-grid">
        ${specializedCardsHtml}
        <article class="svc ask-card reveal">
          <h3>Chưa biết chọn hạng mục nào?</h3>
          <p>Gửi website, chúng tôi gợi ý hạng mục nên làm trước dựa trên hiện trạng của bạn.</p>
          <a class="tbtn line" href="/lien-he/">Nhận tư vấn ${ARROW}</a>
        </article>
      </div>
    </div>
  </section>

  <!-- ============ GỢI Ý THEO NHU CẦU ============ -->
  <section class="sec tint" aria-labelledby="h-chon">
    <div class="wrap">
      <div class="sec-head reveal">
        <div>
          <span class="kicker"><b>Gợi ý</b>Chọn theo nhu cầu</span>
          <h2 id="h-chon">Nên chọn <em>dịch vụ GEO nào?</em></h2>
        </div>
        <p>Đối chiếu vấn đề bạn đang gặp với dịch vụ phù hợp. Nếu gặp nhiều vấn đề cùng lúc, gói trọn gói thường tiết kiệm hơn.</p>
      </div>
      <div class="cmp-wrap reveal">
        <table class="cmp">
          <thead><tr><th scope="col">Bạn đang gặp</th><th scope="col" class="hi">Dịch vụ phù hợp</th></tr></thead>
          <tbody>
              ${needsHtml}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- ============ FAQ ============ -->
  <section class="sec" id="cau-hoi" aria-labelledby="h-faq">
    <div class="wrap faq-grid">
      <div class="faq-side reveal">
        <span class="kicker"><b>FAQ</b>Câu hỏi thường gặp</span>
        <h2 id="h-faq">Hỏi nhanh về dịch vụ GEO</h2>
        <p>Những câu khách hay hỏi trước khi chọn dịch vụ.</p>
        <div class="ask">
          <b>Chưa thấy câu hỏi của bạn?</b>
          <p>Gửi câu hỏi cho chúng tôi, người phụ trách tư vấn sẽ trả lời trực tiếp.</p>
          <a class="tbtn light" href="/lien-he/">Đặt câu hỏi ${ARROW}</a>
        </div>
      </div>
      <div class="faq">${faqHtml}</div>
    </div>
  </section>

  <!-- ============ CTA ============ -->
  <section class="sec" style="padding-top:0" aria-labelledby="h-cta">
    <div class="wrap">
      <div class="cta reveal">
        <span class="cites-float cf1" aria-hidden="true">[1] website-cua-ban.vn</span>
        <span class="cites-float cf2" aria-hidden="true">✓ Được nhắc tên</span>
        <span class="cites-float cf3" aria-hidden="true">[2] báo ngành</span>
        <span class="cites-float cf4" aria-hidden="true">4/4 nền tảng</span>
        <span class="kicker"><b>Bắt đầu</b>Tư vấn và báo giá</span>
        <h2 id="h-cta">Chưa biết bắt đầu từ đâu? <span>Bắt đầu với một lượt audit</span></h2>
        <p>Nhập website để bắt đầu. Ở bước sau bạn để lại tên và email hoặc số điện thoại, chúng tôi sẽ liên hệ lại để tư vấn và báo giá.</p>
        <form class="cta-form" action="/lien-he/" method="get">
          <label class="sr-only" for="cta-site">Website của bạn</label>
          <div class="cta-input">
            <span aria-hidden="true">https://</span>
            <input id="cta-site" name="website" type="text" inputmode="url" autocomplete="url" placeholder="website-cua-ban.vn">
            <button class="tbtn" type="submit">Nhận tư vấn / báo giá ${ARROW}</button>
          </div>
        </form>
      </div>
    </div>
  </section>

</div>`;

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Dịch vụ GEO — ${brand}`,
    url: absoluteUrl('/dich-vu-geo/'),
    image: absoluteUrl('/assets/images/audit-ai.jpg'),
    description:
      '7 dịch vụ GEO từ Audit AI Visibility, Gói GEO trọn gói đến tối ưu nội dung, Schema & Entity, llms.txt, Digital PR và theo dõi trích dẫn AI.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: GEO_SERVICES.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.name,
        // Chi gan URL khi trang dich vu da phat hanh
        ...(isLiveHref(service.href) ? { url: absoluteUrl(service.href) } : {}),
      })),
    },
  };

  return renderLayout({
    title: `Dịch vụ GEO cho doanh nghiệp | Audit AI Visibility & Gói GEO - ${brand}`,
    description:
      'Danh mục dịch vụ GEO: Audit AI Visibility, Gói GEO trọn gói và 5 hạng mục chuyên sâu giúp thương hiệu được ChatGPT, AI Overviews, Perplexity, Gemini nhắc tên.',
    canonicalPath: '/dich-vu-geo/',
    activePath: '/dich-vu-geo/',
    ogImage: '/assets/images/audit-ai.jpg',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
    ],
    schemas: [collectionSchema, buildFaqSchema(SERVICES_HUB_FAQS)],
    content,
    scripts: `
  <script src="/assets/tien/audit-motion.js" defer></script>`,
  });
}
