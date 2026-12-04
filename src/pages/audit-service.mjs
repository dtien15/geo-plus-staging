import { SITE, GEO_SERVICES } from '../data/site.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildFaqSchema,
} from '../components/layout.mjs';

const AUDIT_FAQS = [
  {
    question: 'Audit AI Visibility kiểm tra những nền tảng nào?',
    answer:
      'Kiểm tra mức độ nhận diện và trích dẫn thương hiệu trên ChatGPT, Perplexity, Google AI Overviews và Gemini.',
  },
  {
    question: 'Thời gian hoàn thành một đợt Audit là bao lâu?',
    answer:
      'Hoàn thành trong 5–7 ngày làm việc kèm báo cáo điểm hiển thị và lộ trình ưu tiên 30–90 ngày.',
  },
];

export function renderAuditServicePage() {
  const auditService = GEO_SERVICES.find((s) => s.slug === 'audit-ai-visibility');

  const clusterLinksHtml = auditService.clusters
    .map(
      (item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a></li>`
    )
    .join('');

  const faqHtml = AUDIT_FAQS.map(
    (item) => `
      <details class="faq-item">
        <summary>${escapeHtml(item.question)}</summary>
        <div class="faq-item__body">
          <p>${escapeHtml(item.answer)}</p>
        </div>
      </details>
    `
  ).join('');

  const content = `
    <section class="hero" aria-labelledby="audit-page-title">
      <div class="container hero__grid">
        <div data-hero-step="1">
          <span class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Dịch vụ GEO · Khởi điểm</span>
          <h1 id="audit-page-title">Audit AI Visibility</h1>
          <p class="hero__summary">
            Đo mức độ thương hiệu được AI Search nhắc tên và phát hiện lỗi <code>robots.txt</code>, <code>llms.txt</code>, Schema &amp; Entity khiến website chưa được trích dẫn.
          </p>
          <div class="btn-group">
            <a class="btn btn--primary" href="/lien-he/">Đặt lịch tư vấn Audit</a>
            <a class="btn btn--outline" href="/bang-gia-geo/audit-ai-visibility/">Xem bảng giá audit</a>
          </div>
        </div>

        <aside class="audit-spotlight" data-hero-step="2" aria-labelledby="audit-deliverables-title">
          <figure class="visual-frame visual-frame--float" style="margin-bottom:14px;padding:8px">
            <img
              src="/assets/images/audit-ai.jpg"
              alt="Biểu đồ đo lường Audit AI Visibility và trích dẫn thương hiệu trên AI Search"
              width="640"
              height="360"
              fetchpriority="high"
            >
          </figure>
          <span class="audit-spotlight__tag">Đầu ra chính</span>
          <h2 id="audit-deliverables-title">4 hạng mục bàn giao</h2>
          <ul class="check-list">
            <li>Điểm Share of Voice trên AI Search</li>
            <li>Báo cáo <code>llms.txt</code> &amp; AI crawler</li>
            <li>Kiểm định Schema &amp; Entity</li>
            <li>Lộ trình hành động 30–90 ngày</li>
          </ul>
          <a class="card__more" href="/case-study/">Xem kết quả thực tế →</a>
        </aside>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="audit-scope-title">
      <div class="container">
        <div class="section__header" data-reveal>
          <div>
            <span class="eyebrow">Phạm vi kiểm tra</span>
            <h2 id="audit-scope-title">4 lớp đánh giá chuẩn GEO</h2>
          </div>
        </div>

        <div class="table-wrap" data-reveal data-delay="60">
          <table class="geo-table">
            <thead>
              <tr>
                <th scope="col">Hạng mục</th>
                <th scope="col">Nội dung kiểm tra</th>
                <th scope="col">Đầu ra</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">AI Visibility</th>
                <td>Kiểm thử prompt trên ChatGPT, Perplexity, AI Overviews</td>
                <td>Tỷ lệ nhắc tên &amp; đối thủ</td>
              </tr>
              <tr>
                <th scope="row">Crawl &amp; llms.txt</th>
                <td><code>robots.txt</code>, GPTBot, PerplexityBot, HTML tĩnh</td>
                <td>Danh sách lỗi chặn AI bot</td>
              </tr>
              <tr>
                <th scope="row">Schema &amp; Entity</th>
                <td>Organization, Service, FAQPage, BreadcrumbList</td>
                <td>Bản đồ sửa dữ liệu có cấu trúc</td>
              </tr>
              <tr>
                <th scope="row">Nội dung &amp; Silo</th>
                <td>Cấu trúc Silo, đoạn trả lời ngắn &amp; bảng dữ liệu</td>
                <td>Trang ưu tiên tối ưu trước</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="audit-next-title">
      <div class="container grid-2">
        <article class="card" data-reveal>
          <div>
            <span class="eyebrow">Tìm hiểu thêm</span>
            <h2 id="audit-next-title">Hướng dẫn liên quan</h2>
            <ul class="card__links">
              ${clusterLinksHtml}
            </ul>
          </div>
          <a class="card__more" href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO là gì? →</a>
        </article>

        <article class="card" data-reveal data-delay="70">
          <div>
            <span class="eyebrow">Hỏi đáp nhanh</span>
            <h2>Câu hỏi về Audit</h2>
            <div class="faq-list" style="margin-top:10px">
              ${faqHtml}
            </div>
          </div>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="/bang-gia-geo/audit-ai-visibility/">Xem bảng giá audit</a>
            <a class="btn btn--outline btn--sm" href="/dich-vu-geo/">Về Dịch vụ GEO</a>
          </div>
        </article>
      </div>
    </section>
  `;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Dịch vụ Audit AI Visibility',
    serviceType: 'AI Visibility Audit & GEO Consulting',
    url: absoluteUrl('/dich-vu-geo/audit-ai-visibility/'),
    image: absoluteUrl('/assets/images/audit-ai.jpg'),
    provider: {
      '@type': 'Organization',
      name: SITE.brandName,
      url: absoluteUrl('/'),
    },
    areaServed: 'VN',
    description: auditService.shortDesc,
  };

  return renderLayout({
    title: 'Audit AI Visibility | Dịch vụ GEO - Zafago GEO',
    description:
      'Dịch vụ Audit AI Visibility đo lường hiển thị thương hiệu trên ChatGPT, Perplexity, Google AI Overviews và xử lý lỗi crawl AI, Schema.',
    canonicalPath: '/dich-vu-geo/audit-ai-visibility/',
    activePath: '/dich-vu-geo/',
    ogImage: '/assets/images/audit-ai.jpg',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
      { label: 'Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/' },
    ],
    schemas: [serviceSchema, buildFaqSchema(AUDIT_FAQS)],
    content,
  });
}
