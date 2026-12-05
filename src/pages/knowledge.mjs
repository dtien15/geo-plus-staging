import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { pxHero, pxVisual, pxAnswer, pxHead, pxSection, pxCards, pxFaq, pxCta, PX_ARROW } from '../components/px.mjs';

const KNOWLEDGE_CATEGORIES = [
  { href: '/kien-thuc/geo-co-ban/', icon: 'spark', title: 'GEO cơ bản', desc: 'Khái niệm cốt lõi, phân biệt GEO, SEO, AEO và thuật ngữ cần biết trước khi bắt đầu.' },
  { href: '/kien-thuc/nen-tang-ai/', icon: 'bot', title: 'Nền tảng AI', desc: 'Cách ChatGPT, Google AI Overviews, Perplexity và Gemini đọc website và chọn nguồn để trích dẫn.' },
  { href: '/kien-thuc/huong-dan/', icon: 'doc', title: 'Hướng dẫn thực hành', desc: 'Checklist audit, cấu hình llms.txt, viết đoạn trả lời 40–60 từ và đo AI Visibility.' },
  { href: '/kien-thuc/nghien-cuu/', icon: 'chart', title: 'Nghiên cứu & dữ liệu', desc: 'Phương pháp đo bằng bộ câu hỏi cố định và các yếu tố kỹ thuật ảnh hưởng đến trích dẫn AI.' },
];

const STYLE = '';

/* The bai viet co anh (dung chung cho hub va danh muc). */
export function renderArticleCards(list, { cols = 2 } = {}) {
  return `<div class="pxc-grid cols-${cols}">${list
    .map(
      (a) => `<article class="pxc pxc--media">
      <a class="pxc-thumb" href="${escapeHtml(a.href)}" tabindex="-1" aria-hidden="true"><img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageAlt)}" width="640" height="360" loading="lazy"></a>
      <div class="pxc-body">
        <div class="pxc-top"><span class="pxc-tag">${escapeHtml(a.category)}</span><span class="pxc-meta">${escapeHtml(a.readTime)}</span></div>
        <h3><a href="${escapeHtml(a.href)}">${escapeHtml(a.title)}</a></h3>
        <p>${escapeHtml(a.excerpt)}</p>
        <a class="pxc-more" href="${escapeHtml(a.href)}">Đọc bài viết ${PX_ARROW}</a>
      </div>
    </article>`
    )
    .join('')}</div>`;
}

const CAT_NAV = KNOWLEDGE_CATEGORIES.map((c) => ({ label: c.title, href: c.href }));

function catLayout({ title, description, path, label, content, schemas = [] }) {
  return renderLayout({
    title,
    description,
    canonicalPath: path,
    activePath: '/kien-thuc/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label, href: path },
    ],
    head: STYLE,
    schemas: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: label, url: absoluteUrl(path), description, inLanguage: 'vi' },
      ...schemas,
    ],
    content,
  });
}

function otherCats(path) {
  return pxSection({
    tone: 'soft',
    inner: `${pxHead({ eyebrow: 'Danh mục khác', title: 'Tiếp tục tìm hiểu' })}
    ${pxCards(KNOWLEDGE_CATEGORIES.filter((c) => c.href !== path).map((c) => ({ icon: c.icon, title: c.title, text: c.desc, href: c.href, more: 'Xem danh mục' })), { cols: 3 })}`,
  });
}

const KNOWLEDGE_CTA = pxCta({
  eyebrow: 'Từ kiến thức đến hành động',
  title: 'Muốn biết website của bạn <em>đang ở đâu</em> trên AI?',
  text: 'Audit AI Visibility đo thương hiệu trên bộ câu hỏi thật của khách hàng và chỉ ra việc cần làm trước.',
  actions: [
    { label: 'Đặt lịch tư vấn', href: '/lien-he/' },
    { label: 'Xem dịch vụ Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/' },
  ],
});

export function renderKnowledgeHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'kien-thuc');

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO',
      title: 'Thư viện kiến thức <em>GEO & AI Search</em>',
      lead: 'Giải thích rõ ràng, có ví dụ và các bước làm được ngay: từ GEO là gì, AI chọn nguồn thế nào, đến cách tự kiểm tra website của bạn.',
      actions: [
        { label: 'Đọc bài: GEO là gì', href: '/kien-thuc/geo-co-ban/geo-la-gi/' },
        { label: 'Dùng công cụ miễn phí', href: '/cong-cu/', primary: false },
      ],
      visual: pxVisual('content', { question: 'GEO là gì và khác SEO thế nào?' }),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'Nên bắt đầu đọc từ đâu?',
      answer: 'Nếu mới tìm hiểu, hãy đọc <a href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO là gì</a> để nắm khái niệm Generative Engine Optimization. Sau đó xem cách từng nền tảng AI chọn nguồn, rồi dùng các bài hướng dẫn thực hành và công cụ miễn phí để tự kiểm tra website của bạn.',
      facts: [['Danh mục', '4 nhóm chủ đề'], ['Bài đã xuất bản', `${ARTICLES.length} bài`], ['Đơn vị biên soạn', `Đội ngũ ${SITE.brandName}`]],
    })}

    ${pxSection({
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Danh mục', title: '4 nhóm chủ đề <em>nền tảng</em>', lead: 'Mỗi danh mục dẫn tới bài hướng dẫn chi tiết và dịch vụ GEO liên quan.' })}
      ${pxCards(KNOWLEDGE_CATEGORIES.map((c) => ({ icon: c.icon, title: c.title, text: c.desc, href: c.href, more: 'Xem danh mục' })), { cols: 4 })}`,
    })}

    ${pxSection({
      id: 'bai-viet',
      inner: `${pxHead({ eyebrow: 'Bài viết', title: 'Bài viết mới nhất', lead: 'Mỗi bài có đoạn tóm tắt ngắn ở đầu, mục lục và câu hỏi thường gặp.' })}
      ${renderArticleCards(ARTICLES, { cols: 2 })}`,
    })}

    ${KNOWLEDGE_CTA}
  </div>`;

  return renderLayout({
    title: `${group.label} | Tài liệu & Hướng dẫn - ${SITE.brandName}`,
    description: group.description,
    canonicalPath: group.href,
    activePath: group.href,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: group.label, href: group.href },
    ],
    head: STYLE,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: group.label,
        url: absoluteUrl(group.href),
        description: group.description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: absoluteUrl(a.href) })),
        },
      },
    ],
    content,
  });
}

export function renderKnowledgeBasicsPage() {
  const glossary = [
    { icon: 'spark', title: 'GEO (Generative Engine Optimization)', text: 'Tối ưu nội dung, khả năng đọc của AI crawler và thông tin thực thể để công cụ AI hiểu đúng và có cơ sở trích dẫn thương hiệu.' },
    { icon: 'search', title: 'AI Visibility', text: 'Mức độ thương hiệu xuất hiện, và xuất hiện chính xác, trong câu trả lời của ChatGPT, Perplexity, AI Overviews, Gemini.' },
    { icon: 'doc', title: 'Trả lời trực diện (40–60 từ)', text: 'Đoạn trả lời ngắn đặt ngay dưới tiêu đề, đọc riêng vẫn hiểu, giúp AI trích xuất chính xác.' },
    { icon: 'code', title: 'llms.txt', text: 'Tệp Markdown ở gốc website tóm tắt thương hiệu và các trang quan trọng cho mô hình ngôn ngữ.' },
    { icon: 'net', title: 'Entity (thực thể)', text: 'Một đối tượng được máy nhận diện rõ ràng: tổ chức, người, sản phẩm, dịch vụ, địa điểm.' },
    { icon: 'chart', title: 'Share of Voice trên AI', text: 'Tỷ lệ số lần thương hiệu được nhắc trên tổng số lượt chạy một bộ câu hỏi cố định.' },
  ];
  const ownArticles = ARTICLES.filter((a) => a.categoryHref === '/kien-thuc/geo-co-ban/');

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Cơ bản',
      title: 'GEO cơ bản: <em>nền tảng</em> để AI hiểu đúng',
      lead: 'Khái niệm cốt lõi, bảng phân biệt GEO với SEO và AEO, cùng các thuật ngữ bạn sẽ gặp khi làm việc với đội ngũ GEO.',
      actions: [
        { label: 'Đọc bài: GEO là gì', href: '/kien-thuc/geo-co-ban/geo-la-gi/' },
        { label: 'Xem dịch vụ GEO', href: '/dich-vu-geo/', primary: false },
      ],
      visual: pxVisual('content', { question: 'GEO khác SEO ở điểm nào?' }),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'GEO khác SEO ở điểm nào?',
      answer: 'SEO giúp trang xếp hạng cao trong danh sách kết quả tìm kiếm. GEO giúp thương hiệu được công cụ AI nhắc tên và trích nguồn trong câu trả lời tổng hợp. GEO xây trên nền SEO tốt, bổ sung đoạn trả lời trực diện, dữ liệu có cấu trúc, khả năng đọc của AI crawler và nhắc tên từ nguồn bên ngoài.',
    })}

    ${pxSection({
      id: 'so-sanh',
      inner: `${pxHead({ eyebrow: 'So sánh nhanh', title: 'GEO, SEO và AEO khác nhau thế nào?' })}
      <div class="px-table-wrap"><table class="px-table">
        <thead><tr><th scope="col">Phương pháp</th><th scope="col">Mục tiêu chính</th><th scope="col">Yếu tố trọng tâm</th></tr></thead>
        <tbody>
          <tr><th scope="row">SEO</th><td>Xếp hạng cao trong danh sách kết quả tìm kiếm</td><td>Từ khóa, liên kết nội bộ, kỹ thuật crawl, liên kết từ website khác</td></tr>
          <tr><th scope="row">AEO</th><td>Trả lời trực tiếp câu hỏi ngắn, tìm kiếm giọng nói</td><td>Đoạn hỏi đáp súc tích, đoạn trích nổi bật, schema FAQ</td></tr>
          <tr><th scope="row">GEO</th><td>Được công cụ AI tổng hợp nhắc tên và trích nguồn</td><td>Trả lời trực diện, thực thể rõ ràng, <code>llms.txt</code>, nhắc tên từ nguồn uy tín, số liệu có nguồn</td></tr>
        </tbody>
      </table></div>`,
    })}

    ${pxSection({
      id: 'thuat-ngu',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Thuật ngữ', title: '6 thuật ngữ GEO <em>cần biết</em>' })}
      ${pxCards(glossary, { cols: 3 })}`,
    })}

    ${ownArticles.length ? pxSection({ inner: `${pxHead({ eyebrow: 'Bài viết', title: 'Bài viết trong danh mục' })}${renderArticleCards(ownArticles, { cols: 2 })}` }) : ''}

    ${otherCats('/kien-thuc/geo-co-ban/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `GEO cơ bản | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Kiến thức GEO cơ bản: phân biệt GEO, SEO, AEO bằng bảng so sánh và giải thích 6 thuật ngữ nền tảng cho tìm kiếm bằng AI.',
    path: '/kien-thuc/geo-co-ban/',
    label: 'GEO cơ bản',
    content,
  });
}

export function renderKnowledgePlatformsPage() {
  const platforms = [
    { name: 'Google AI Overviews', crawler: 'Googlebot · Google-Extended', how: 'Dựa trên chỉ mục tìm kiếm của Google, ưu tiên trang uy tín có đoạn trả lời ngắn dễ trích.', action: 'Tiêu đề dạng câu hỏi, schema FAQ/Service, HTML đọc được không cần JavaScript.' },
    { name: 'ChatGPT Search', crawler: 'OAI-SearchBot · GPTBot · ChatGPT-User', how: 'Tìm nguồn có câu trả lời trực diện, bảng thông số rõ ràng và thương hiệu được nhắc nhất quán.', action: 'Cho phép OAI-SearchBot trong robots.txt, tạo /llms.txt, củng cố nhắc tên bên ngoài.' },
    { name: 'Perplexity', crawler: 'PerplexityBot', how: 'Hiển thị nguồn theo từng ý, thường chọn bài có số liệu cụ thể và ngày cập nhật rõ.', action: 'Đưa số liệu có nguồn, ngày cập nhật và tác giả vào nội dung trọng tâm.' },
    { name: 'Google Gemini', crawler: 'Google-Extended', how: 'Tận dụng dữ liệu của Google, gồm thông tin thực thể và hồ sơ doanh nghiệp.', action: 'Đồng bộ schema Organization, sameAs và thông tin liên hệ trên các nguồn.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Nền tảng AI',
      title: '4 nền tảng AI: <em>đọc và trích nguồn</em> thế nào?',
      lead: 'Mỗi công cụ dùng bot thu thập và cách chọn nguồn khác nhau. Hiểu cơ chế giúp bạn ưu tiên đúng việc thay vì làm dàn trải.',
      actions: [
        { label: 'Kiểm tra robots.txt & llms.txt', href: '/cong-cu/kiem-tra-llms-txt/' },
        { label: 'Xem dịch vụ llms.txt & crawl AI', href: '/dich-vu-geo/llms-txt-crawl-ai/', primary: false },
      ],
      visual: pxVisual('crawl'),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'Các nền tảng AI chọn nguồn để trích dẫn như thế nào?',
      answer: 'Các nền tảng AI tìm kiếm thường thu thập trang bằng bot riêng, sau đó chọn đoạn nội dung trả lời đúng câu hỏi từ nguồn đáng tin. Website cần cho bot truy cập, có nội dung trong HTML, đoạn trả lời rõ ràng, thông tin thực thể nhất quán và được nguồn khác nhắc đến. Cơ chế cụ thể của mỗi nền tảng không được công bố đầy đủ.',
    })}

    ${pxSection({
      id: 'bang-so-sanh',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'So sánh', title: 'Bot, cách chọn nguồn và việc cần làm', lead: 'Tổng hợp từ tài liệu công khai của các nền tảng và quan sát thực tế; có thể thay đổi theo thời gian.' })}
      <div class="px-table-wrap"><table class="px-table">
        <thead><tr><th scope="col">Nền tảng</th><th scope="col">Bot thu thập</th><th scope="col">Cách chọn nguồn</th><th scope="col">Việc nên làm</th></tr></thead>
        <tbody>${platforms.map((p) => `<tr><th scope="row">${escapeHtml(p.name)}</th><td><code>${escapeHtml(p.crawler)}</code></td><td>${escapeHtml(p.how)}</td><td>${escapeHtml(p.action)}</td></tr>`).join('')}</tbody>
      </table></div>
      <p class="px-byline">Đọc thêm: <a href="/kien-thuc/huong-dan/llms-txt-la-gi/">llms.txt là gì</a> · <a href="/dich-vu-geo/llms-txt-crawl-ai/">dịch vụ mở đường cho AI crawler</a></p>`,
    })}

    ${otherCats('/kien-thuc/nen-tang-ai/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `Nền tảng AI Search | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Cách Google AI Overviews, ChatGPT Search, Perplexity và Gemini thu thập website và chọn nguồn trích dẫn, kèm việc nên làm cho từng nền tảng.',
    path: '/kien-thuc/nen-tang-ai/',
    label: 'Nền tảng AI',
    content,
  });
}

export function renderKnowledgeGuidesPage() {
  const guides = ARTICLES.filter((a) => a.categoryHref === '/kien-thuc/huong-dan/');
  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Hướng dẫn',
      title: 'Hướng dẫn GEO <em>từng bước</em>',
      lead: 'Bài hướng dẫn cho đội kỹ thuật và nội dung: đo AI Visibility, checklist audit website, cấu hình llms.txt. Mỗi bài có các bước làm được ngay.',
      actions: [
        { label: 'Mở công cụ miễn phí', href: '/cong-cu/' },
        { label: 'Xem dịch vụ GEO', href: '/dich-vu-geo/', primary: false },
      ],
      visual: pxVisual('schema'),
      nav: CAT_NAV,
    })}

    ${pxSection({
      id: 'bai-viet',
      inner: `${pxHead({ eyebrow: 'Bài hướng dẫn', title: `${guides.length} bài hướng dẫn <em>đã xuất bản</em>`, lead: 'Các bài mới được bổ sung dần theo cụm chủ đề của từng dịch vụ.' })}
      ${renderArticleCards(guides, { cols: 3 })}`,
    })}

    ${otherCats('/kien-thuc/huong-dan/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `Hướng dẫn thực hành GEO | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Bài hướng dẫn thực hành GEO từng bước: đo AI Visibility, checklist audit website và cấu hình llms.txt cho AI crawler.',
    path: '/kien-thuc/huong-dan/',
    label: 'Hướng dẫn thực hành',
    content,
  });
}

export function renderKnowledgeResearchPage() {
  const observations = [
    { icon: 'code', title: 'Nội dung có trong HTML', text: 'Trang chỉ hiển thị nội dung sau khi chạy JavaScript có nguy cơ bị bot bỏ sót nội dung chính nếu không dựng sẵn HTML.' },
    { icon: 'doc', title: 'Đoạn trả lời 40–60 từ', text: 'Trang mở đầu trực diện bằng định nghĩa, phạm vi và đối tượng giúp AI trích xuất chính xác hơn so với phần mở đầu dài.' },
    { icon: 'net', title: 'Thông tin thực thể nhất quán', text: 'Tên, dịch vụ, FAQ và hồ sơ bên ngoài thống nhất giúp giảm sai lệch khi AI tổng hợp từ nhiều nguồn.' },
    { icon: 'layers', title: 'Cấu trúc tối đa 3 cấp', text: 'Đường dẫn ngắn kèm breadcrumb giúp bot khám phá đủ cụm nội dung mà không bỏ sót trang con.' },
  ];
  const method = [
    { title: 'Chọn bộ câu hỏi', text: 'Từ 50 câu theo hành trình mua: tìm hiểu, so sánh, chọn nhà cung cấp.' },
    { title: 'Chạy lặp lại', text: 'Mỗi câu chạy nhiều lần trên từng nền tảng để giảm sai lệch do câu trả lời thay đổi.' },
    { title: 'Ghi nhận', text: 'Có nhắc tên không, có dẫn link không, sắc thái và đối thủ xuất hiện.' },
    { title: 'So sánh giữa các kỳ', text: 'Giữ nguyên bộ câu hỏi để thấy thay đổi thật sau mỗi đợt tối ưu.' },
  ];
  const faqs = [
    { question: 'Nghiên cứu dữ liệu trong GEO tập trung vào điều gì?', answer: 'Tập trung đo sự thay đổi tỷ lệ nhắc tên thương hiệu, trang được trích dẫn và lỗi truy cập của AI crawler trên cùng một bộ câu hỏi cố định qua các mốc thời gian, thay vì thử ngẫu nhiên từng câu.' },
    { question: 'Vì sao không dùng một lần hỏi AI để kết luận?', answer: 'Câu trả lời của AI thay đổi theo thời điểm, cách hỏi và ngữ cảnh. Một lần hỏi chỉ là một mẫu. Chạy lặp lại trên bộ câu hỏi cố định cho số liệu ổn định và so sánh được giữa các kỳ.' },
    { question: 'Các quan sát trên trang này có phải số liệu đo được không?', answer: 'Không. Đây là các quan sát thực hành và nguyên tắc kỹ thuật phổ biến, dùng làm giả thuyết để kiểm tra trên chính bộ câu hỏi của doanh nghiệp, không phải kết quả nghiên cứu định lượng.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Nghiên cứu',
      title: 'Đo lường GEO <em>có cơ sở</em>',
      lead: 'Phương pháp đo bằng bộ câu hỏi cố định và các yếu tố kỹ thuật, nội dung đáng theo dõi khi đánh giá khả năng AI trích dẫn website.',
      actions: [
        { label: 'Dịch vụ theo dõi trích dẫn AI', href: '/dich-vu-geo/theo-doi-trich-dan-ai/' },
        { label: 'Xem Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('track'),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'Đo hiệu quả GEO bằng cách nào?',
      answer: 'Cách đáng tin nhất là dùng một bộ câu hỏi cố định theo hành trình mua của khách hàng, chạy lặp lại trên từng nền tảng AI và ghi nhận thương hiệu có được nhắc tên, dẫn link hay không. Giữ nguyên bộ câu hỏi giữa các kỳ để so sánh thay đổi sau mỗi đợt tối ưu.',
    })}

    ${pxSection({
      id: 'phuong-phap',
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Phương pháp', title: 'Đo bằng <em>bộ câu hỏi cố định</em>' })}
      ${pxCards(method.map((m) => ({ title: m.title, text: m.text })), { cols: 4, numbered: true })}`,
    })}

    ${pxSection({
      id: 'yeu-to',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Quan sát thực hành', title: '4 yếu tố đáng theo dõi', lead: 'Là giả thuyết để kiểm tra trên bộ câu hỏi của ngành bạn, không phải số liệu nghiên cứu định lượng.' })}
      ${pxCards(observations, { cols: 4 })}`,
    })}

    ${pxSection({ id: 'cau-hoi', inner: pxFaq(faqs) })}
    ${otherCats('/kien-thuc/nghien-cuu/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `Nghiên cứu & dữ liệu GEO | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Phương pháp đo GEO bằng bộ câu hỏi cố định và 4 yếu tố kỹ thuật, nội dung ảnh hưởng đến khả năng AI trích dẫn website.',
    path: '/kien-thuc/nghien-cuu/',
    label: 'Nghiên cứu & dữ liệu',
    schemas: [buildFaqSchema(faqs)],
    content,
  });
}
