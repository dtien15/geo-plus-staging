import { SITE, GEO_SERVICES, LIVE_ROUTES } from '../data/site.mjs';
import { PRICING_PACKAGES, SPECIALIZED_SERVICE_PRICING, PRICING_APPROVED, pending, priceOf, unitOf } from '../data/pricing.mjs';
import { SERVICE_CONTENT, SERVICE_FIT } from '../data/page-content.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { hasServiceHeroVisual, renderServiceHeroVisual } from '../components/service-hero-visuals.mjs';
import {
  pxHero,
  pxVisual,
  pxAnswer,
  pxHead,
  pxSection,
  pxCards,
  pxSteps,
  pxScope,
  pxPrice,
  pxFaq,
  pxCta,
  pxProse,
  pxFit,
} from '../components/px.mjs';

const UPDATED = '2026-12-08';
const UPDATED_VI = '08/12/2026';

/* Cong cu mien phi lien quan tung dich vu (chi trang dang phat hanh). */
const SERVICE_TOOLS = {
  'llms-txt-crawl-ai': { title: 'Kiểm tra llms.txt miễn phí', href: '/cong-cu/kiem-tra-llms-txt/' },
  'schema-entity': { title: 'Tạo schema JSON-LD miễn phí', href: '/cong-cu/tao-schema/' },
  'theo-doi-trich-dan-ai': { title: 'Tự đánh giá website cho AI miễn phí', href: '/cong-cu/kiem-tra-ai-visibility/' },
  'toi-uu-noi-dung-cho-ai': { title: 'Tự đánh giá website cho AI miễn phí', href: '/cong-cu/kiem-tra-ai-visibility/' },
};

const isLive = (href) => LIVE_ROUTES.includes(href);

// Tieu de muc "khi nao can" viet theo noi dau cua khach, khong dung thuat ngu.
const SIGN_TITLE = {
  'goi-geo-tron-goi': 'Nhiều việc cần làm nhưng <em>thiếu người điều phối?</em>',
  'toi-uu-noi-dung-cho-ai': 'Viết nhiều bài mà <em>AI vẫn không trích?</em>',
  'schema-entity': 'AI đang <em>hiểu sai</em> về doanh nghiệp bạn?',
  'llms-txt-crawl-ai': 'AI có <em>vào đọc được</em> website của bạn không?',
  'digital-pr-brand-mentions': 'Ngoài website, <em>còn ai nói về bạn?</em>',
  'theo-doi-trich-dan-ai': 'Làm GEO rồi, <em>sao biết có hiệu quả?</em>',
};

export function renderServiceDetailPage(service) {
  const c = SERVICE_CONTENT[service.slug];
  const isFullPackage = service.slug === 'goi-geo-tron-goi';
  const pkg = PRICING_PACKAGES.find((p) => p.id === service.slug);
  const enterprise = PRICING_PACKAGES.find((p) => p.id === 'geo-enterprise');
  const inlinePrice = SPECIALIZED_SERVICE_PRICING[service.slug];
  const priceData = pkg || inlinePrice;
  const priceHref = isFullPackage ? '/bang-gia-geo/goi-geo-tron-goi/' : '#bang-gia';
  const siblings = GEO_SERVICES.filter((s) => s.slug !== service.slug && s.slug !== 'audit-ai-visibility').slice(0, 3);

  const liveClusters = (service.clusters || []).filter((cl) => isLive(cl.href));
  const learnMore = [
    ...liveClusters.map((cl) => ({ icon: 'doc', tag: 'Bài hướng dẫn', title: cl.title, text: 'Bài viết giải thích chi tiết, có ví dụ và các bước làm được ngay.', href: cl.href, more: `Đọc: ${cl.title}` })),
  ];
  if (!liveClusters.some((cl) => cl.href === '/kien-thuc/geo-co-ban/geo-la-gi/')) {
    learnMore.push({ icon: 'spark', tag: 'Kiến thức nền', title: 'GEO là gì?', text: 'Định nghĩa Generative Engine Optimization, khác gì SEO và vì sao doanh nghiệp cần quan tâm.', href: '/kien-thuc/geo-co-ban/geo-la-gi/', more: 'Đọc: GEO là gì' });
  }
  const tool = SERVICE_TOOLS[service.slug];
  if (tool && isLive(tool.href)) {
    learnMore.push({ icon: 'search', tag: 'Công cụ miễn phí', title: tool.title, text: 'Tự kiểm tra nhanh trước khi làm việc với đội ngũ, không cần đăng ký.', href: tool.href, more: tool.title });
  }
  if (learnMore.length < 3) {
    learnMore.push({ icon: 'chart', tag: 'Bước đầu tiên', title: 'Audit AI Visibility', text: 'Đo hiện trạng thương hiệu trên AI trước khi quyết định đầu tư vào hạng mục nào.', href: '/dich-vu-geo/audit-ai-visibility/', more: 'Xem dịch vụ Audit' });
  }

  const faqs = c.faqs;

  const hero = pxHero({
    eyebrow: 'Dịch vụ GEO',
    title: c.titleHtml,
    lead: service.shortDesc,
    actions: [
      { label: 'Nhận báo giá', href: '/lien-he/' },
      { label: isFullPackage ? 'Bảng giá gói' : 'Xem chi phí', href: priceHref, primary: false },
    ],
    chips: [priceData ? pending(`Từ ${priceData.price}`, '') : '', ...(c.facts || []).slice(0, 1).map(([, v]) => v)].filter(Boolean),
    visual: hasServiceHeroVisual(service.slug) ? renderServiceHeroVisual(service.slug) : service.slug === 'schema-entity' ? pxVisual('schema', { question: c.question }) : `<img class="taste-hero-photo" src="/assets/images/${isFullPackage ? 'industry-b2b' : 'geo-helpful-content'}.webp" alt="Minh họa ${escapeHtml(service.name)}" width="720" height="480">`,
    nav: [
      { label: 'Trả lời nhanh', href: '#tra-loi-nhanh' },
      { label: 'Khi nào cần', href: '#dau-hieu' },
      ...(SERVICE_FIT[service.slug] ? [{ label: 'Phù hợp với ai', href: '#phu-hop' }] : []),
      { label: 'Phạm vi', href: '#pham-vi' },
      { label: 'Quy trình', href: '#quy-trinh' },
      { label: 'Chi phí', href: priceHref },
      { label: 'Câu hỏi thường gặp', href: '#cau-hoi' },
    ],
  });

  const price = isFullPackage
    ? pxPrice({
        name: pending(`${pkg.name} — lộ trình 90 ngày`, pkg.name),
        price: priceOf(pkg),
        unit: unitOf(pkg),
        note: pending(
          `Doanh nghiệp quy mô lớn, đa thị trường có thể chọn ${enterprise.name} (${enterprise.price} ${enterprise.unit}). Chi phí Audit đầu kỳ được khấu trừ khi ký tiếp gói 90 ngày.`,
          `Chi phí và thời gian triển khai được báo riêng sau khi chúng tôi xem website của bạn. Doanh nghiệp nhiều thị trường, nhiều ngôn ngữ có thể hỏi thêm về ${enterprise.name}.`
        ),
        items: pkg.whatWeDo,
        actions: [
          { label: 'Bảng giá gói', href: '/bang-gia-geo/goi-geo-tron-goi/' },
          { label: 'Nhận đề xuất', href: '/lien-he/', primary: false },
        ],
      })
    : pxPrice({
        name: `Chi phí dịch vụ ${service.name}`,
        price: priceOf(inlinePrice),
        unit: unitOf(inlinePrice),
        note: pending(
          'Giá tham khảo cho phạm vi tiêu chuẩn. Báo giá cuối cùng phụ thuộc quy mô website và hiện trạng sau khi rà soát.',
          'Chi phí được báo riêng theo quy mô website và hiện trạng sau khi chúng tôi rà soát.'
        ),
        items: inlinePrice.whatWeDo,
        actions: [
          { label: 'Nhận báo giá', href: '/lien-he/' },
          { label: 'Xem dịch vụ kiểm tra', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
        ],
      });

  const content = `<div class="px">
    ${hero}
    ${pxAnswer({ question: c.question, answer: c.answer, facts: c.facts })}

    ${pxSection({
      id: 'dau-hieu',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Khi nào cần', title: SIGN_TITLE[service.slug] || `Khi nào nên làm <em>${escapeHtml(service.name)}</em>?`, lead: 'Nếu bạn thấy mình trong một trong các tình huống dưới đây, đây là việc nên làm trước.' })}
      ${pxCards(c.signs, { cols: 3 })}`,
    })}

    ${SERVICE_FIT[service.slug] ? pxSection({
      id: 'phu-hop',
      inner: `${pxHead({ eyebrow: 'Phù hợp với ai', title: 'Dịch vụ này <em>có hợp với bạn không?</em>', lead: 'Tự kiểm tra nhanh trước khi liên hệ. Nếu chưa phù hợp, chúng tôi sẽ gợi ý hạng mục nên làm trước.' })}
      ${pxFit(SERVICE_FIT[service.slug])}`,
    }) : ''}

    ${pxSection({
      id: 'pham-vi',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Phạm vi & bàn giao', title: 'Chúng tôi làm gì, bạn nhận được gì?', lead: 'Phạm vi được ghi rõ trong đề xuất trước khi bắt đầu. Phần việc ngoài phạm vi sẽ được trao đổi và xác nhận trước khi thực hiện.' })}
      ${pxScope({
        doItems: priceData ? priceData.whatWeDo : service.deliverables,
        getItems: service.deliverables,
        note: 'Không cam kết thứ hạng hay số lần được AI nhắc tên — câu trả lời của AI thay đổi theo thời điểm và ngữ cảnh. Chúng tôi cam kết khối lượng việc, tài liệu bàn giao và báo cáo đo trung thực.',
      })}`,
    })}

    ${pxSection({
      id: 'quy-trinh',
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Quy trình', title: 'Làm theo những bước nào, <em>mất bao lâu?</em>', lead: 'Mốc thời gian là ước tính cho phạm vi thông thường; lịch cụ thể được chốt trong đề xuất.' })}
      ${pxSteps(c.steps)}`,
    })}

    ${pxSection({ inner: price })}

    ${pxSection({
      id: 'tim-hieu-them',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Tìm hiểu thêm', title: 'Đọc thêm <em>trước khi quyết định</em>', lead: 'Hiểu rõ vấn đề trước, buổi trao đổi với đội ngũ sẽ đi thẳng vào việc của bạn.' })}
      ${pxCards(learnMore.slice(0, 3), { cols: Math.max(1, Math.min(3, learnMore.length)) })}`,
    })}

    ${pxSection({ id: 'cau-hoi', inner: pxFaq(faqs, { lead: `Những câu khách hàng hay hỏi về ${service.name}.` }) })}

    ${pxSection({
      id: 'dich-vu-khac',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Dịch vụ liên quan', title: 'Nên làm kèm <em>với việc gì?</em>', lead: 'Các hạng mục có thể hỗ trợ nhau. Chỉ chọn thêm phần việc phù hợp với hiện trạng và nguồn lực của doanh nghiệp.' })}
      ${pxCards(siblings.map((s) => ({ thumb: s.slug, tag: s.priorityTag, title: s.name, text: s.shortDesc, href: s.href, more: `Xem ${s.name}` })), { cols: Math.min(3, siblings.length) })}
      <p class="px-byline">Đơn vị chịu trách nhiệm nội dung: đội ngũ ${escapeHtml(SITE.brandName)} · Cập nhật ${UPDATED_VI} · <a href="/dich-vu-geo/">Xem tất cả dịch vụ GEO</a></p>`,
    })}

    ${pxCta({
      eyebrow: 'Bắt đầu từ hiện trạng',
      title: 'Chưa chắc website của bạn <em>cần làm đến đâu?</em>',
      text: `Gửi website và lĩnh vực kinh doanh. Đội ngũ xem hiện trạng rồi cho bạn biết có cần ${escapeHtml(service.name)} không, làm phần nào và chi phí bao nhiêu.`,
      actions: [
        { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/' },
      ],
    })}
  </div>`;

  return renderLayout({
    title: `${service.name} | Dịch vụ GEO - ${SITE.brandName}`,
    description: service.shortDesc,
    canonicalPath: service.href,
    ...(hasServiceHeroVisual(service.slug) ? { head: '<link rel="stylesheet" href="/assets/service-hero.css">', scripts: '<script src="/assets/service-hero.js" defer></script>' } : {}),
    activePath: '/dich-vu-geo/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Dịch vụ GEO', href: '/dich-vu-geo/' },
      { label: service.name, href: service.href },
    ],
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        url: absoluteUrl(service.href),
        serviceType: service.keyword,
        description: service.shortDesc,
        dateModified: UPDATED,
        areaServed: 'VN',
        provider: { '@type': 'Organization', name: SITE.brandName, url: absoluteUrl('/') },
        ...(PRICING_APPROVED && priceData && priceData.priceNumeric
          ? { offers: { '@type': 'Offer', price: priceData.priceNumeric, priceCurrency: 'VND', url: absoluteUrl(isFullPackage ? '/bang-gia-geo/goi-geo-tron-goi/' : service.href) } }
          : {}),
      },
      buildFaqSchema(faqs),
    ],
    content,
  });
}

export function renderAboutPage() {
  const principles = [
    { icon: 'shield', title: 'Trung thực dữ liệu', text: 'Không cam kết vị trí trên AI. Mọi đề xuất gắn với công việc cụ thể và chỉ số kiểm chứng được.' },
    { icon: 'code', title: 'Kỹ thuật đi cùng nội dung', text: 'Người phụ trách website và biên tập viên phối hợp với người có chuyên môn của doanh nghiệp để xử lý cả nội dung lẫn cài đặt.' },
    { icon: 'doc', title: 'Bàn giao để bạn tự làm tiếp', text: 'Mỗi dự án có tài liệu, bộ câu hỏi đo lường và quy trình để đội ngũ của bạn tiếp tục.' },
  ];
  const notDo = [
    'Không mua bán backlink hay đánh giá',
    'Không viết đánh giá, lời chứng thực giả',
    'Không cam kết "top 1" hay "chắc chắn được AI nhắc tên"',
    'Bàn giao quyền quản lý tài khoản và dữ liệu theo thỏa thuận',
  ];
  const services = GEO_SERVICES.slice(0, 6).map((s) => ({ thumb: s.slug, tag: s.priorityTag, title: s.name, text: s.shortDesc, href: s.href, more: `Xem ${s.name}` }));

  const content = `<div class="px">
    ${pxHero({
      eyebrow: `Về ${SITE.brandName}`,
      title: 'Giúp thương hiệu được <em>AI hiểu đúng</em> và nhắc tên',
      lead: `${SITE.brandName} làm Generative Engine Optimization (GEO): tối ưu website và nội dung để ChatGPT, Google AI Overviews, Perplexity và Gemini hiểu đúng doanh nghiệp và có cơ sở để trích dẫn.`,
      actions: [
        { label: 'Xem dịch vụ GEO', href: '/dich-vu-geo/' },
        { label: 'Liên hệ đội ngũ', href: '/lien-he/', primary: false },
      ],
      visual: pxVisual('about'),
    })}

    ${pxAnswer({
      question: `${SITE.brandName} là ai?`,
      answer: `<b>${escapeHtml(SITE.brandName)}</b> là đơn vị tư vấn và triển khai GEO cho doanh nghiệp Việt Nam. Chúng tôi kiểm tra cách AI đang nói về thương hiệu, sửa phần kỹ thuật để bot AI đọc được website, viết lại nội dung theo kiểu trả lời trực diện và đo kết quả bằng bộ câu hỏi cố định.`,
      facts: [['Lĩnh vực', 'Generative Engine Optimization'], ['Nền tảng theo dõi', 'ChatGPT, AI Overviews, Perplexity, Gemini'], ['Khu vực', 'Việt Nam']],
    })}

    ${pxSection({
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Nguyên tắc', title: '3 nguyên tắc trong <em>mọi dự án</em>' })}
      ${pxCards(principles, { cols: 3 })}`,
    })}

    ${pxSection({
      inner: `${pxHead({ eyebrow: 'Cam kết', title: 'Điều chúng tôi làm và không làm', lead: 'GEO là việc dài hạn. Cách làm minh bạch giúp doanh nghiệp đánh giá đúng hiệu quả.' })}
      ${pxScope({
        doTitle: 'Chúng tôi làm',
        doItems: ['Đo hiện trạng trước khi đề xuất', 'Ghi rõ phạm vi, thời gian và tài liệu bàn giao', 'Báo cáo bằng cùng một bộ câu hỏi giữa các kỳ', 'Giải thích giới hạn của từng phương pháp'],
        getTitle: 'Chúng tôi không làm',
        getItems: notDo,
      })}`,
    })}

    ${pxSection({
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Dịch vụ', title: 'GEO PLUS làm <em>những việc gì?</em>', lead: 'Bắt đầu bằng Audit AI Visibility hoặc chọn đúng hạng mục đang là vấn đề cần xử lý.' })}
      ${pxCards(services, { cols: 3 })}`,
    })}

    ${pxCta({
      eyebrow: 'Trao đổi',
      title: 'Bạn muốn biết AI đang nói gì <em>về thương hiệu</em>?',
      text: 'Gửi website và lĩnh vực, đội ngũ sẽ đề xuất bước bắt đầu phù hợp.',
      actions: [
        { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
        { label: 'Bảng giá GEO', href: '/bang-gia-geo/' },
      ],
    })}
  </div>`;

  return renderLayout({
    title: `Về chúng tôi | ${SITE.brandName}`,
    description: `Tìm hiểu về ${SITE.brandName}, đơn vị triển khai GEO giúp thương hiệu được AI hiểu đúng, cùng nguyên tắc làm việc minh bạch với doanh nghiệp.`,
    canonicalPath: '/ve-chung-toi/',
    activePath: '/ve-chung-toi/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Về chúng tôi', href: '/ve-chung-toi/' },
    ],
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: `Về ${SITE.brandName}`,
        url: absoluteUrl('/ve-chung-toi/'),
        about: { '@type': 'Organization', name: SITE.brandName, url: absoluteUrl('/') },
      },
    ],
    content,
  });
}

export function renderPolicyPage() {
  const sections = [
    ['Bảo mật thông tin và dữ liệu website', 'Thông tin liên hệ, tên miền, dữ liệu kỹ thuật và báo cáo Audit AI Visibility của khách hàng chỉ dùng cho mục đích tư vấn và triển khai dự án, không chia sẻ cho bên thứ ba khi chưa có sự đồng ý bằng văn bản.'],
    ['Quyền sở hữu nội dung và tài sản kỹ thuật', 'Bài viết, tệp llms.txt, mã schema JSON-LD, bộ câu hỏi đo lường và tài liệu hướng dẫn thuộc quyền sở hữu của doanh nghiệp khách hàng sau khi bàn giao.'],
    ['Minh bạch trong báo cáo', 'Câu trả lời của công cụ AI thay đổi theo thời điểm và ngữ cảnh. Chúng tôi báo cáo dựa trên bộ câu hỏi cố định, ghi rõ phương pháp và giới hạn, không dùng số liệu giả lập.'],
    ['Biểu mẫu trên website', 'Biểu mẫu tư vấn hiện ở chế độ xem trước và chưa gửi dữ liệu đi. Khi biểu mẫu được kết nối chính thức, trang này sẽ cập nhật cách lưu trữ và thời gian giữ dữ liệu.'],
  ];

  const body = sections
    .map(([t, d], i) => `<h2 id="muc-${i + 1}">${i + 1}. ${escapeHtml(t)}</h2><p>${escapeHtml(d)}</p>`)
    .join('');

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Chính sách & điều khoản',
      title: 'Chính sách bảo mật và <em>nguyên tắc triển khai</em>',
      lead: `Cách ${SITE.brandName} bảo vệ dữ liệu khách hàng, quy định quyền sở hữu tài sản số và tiêu chuẩn báo cáo khi triển khai dịch vụ GEO.`,
      actions: [{ label: 'Liên hệ khi cần giải đáp', href: '/lien-he/' }],
      nav: sections.map(([t], i) => ({ label: t, href: `#muc-${i + 1}` })),
    })}
    ${pxSection({
      inner: pxProse(`<p class="px-byline">Cập nhật lần cuối: ${UPDATED_VI}</p>${body}<p>Có câu hỏi về chính sách? <a href="/lien-he/">Liên hệ đội ngũ ${escapeHtml(SITE.brandName)}</a> hoặc xem <a href="/ve-chung-toi/">nguyên tắc làm việc của chúng tôi</a>.</p>`),
    })}
  </div>`;

  return renderLayout({
    title: `Chính sách & điều khoản | ${SITE.brandName}`,
    description: `Chính sách bảo mật thông tin, quyền sở hữu tài sản số và nguyên tắc báo cáo minh bạch khi triển khai dịch vụ GEO tại ${SITE.brandName}.`,
    canonicalPath: '/chinh-sach/',
    activePath: '/chinh-sach/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Chính sách & điều khoản', href: '/chinh-sach/' },
    ],
    content,
  });
}
