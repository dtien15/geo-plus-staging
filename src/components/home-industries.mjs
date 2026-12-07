import { escapeHtml as e } from './layout.mjs';

const industries = [
  { image: 'retail', label: 'Bán lẻ & thương mại điện tử', question: 'Sản phẩm nào phù hợp với nhu cầu của tôi?', href: '/he-sinh-thai/thuong-mai-dien-tu/', alt: 'Mẫu minh họa người bán hàng quản lý cửa hàng trực tuyến' },
  { image: 'hospitality', label: 'Du lịch & khách sạn', question: 'Nên ở đâu cho chuyến đi cùng gia đình?', href: '/he-sinh-thai/du-lich-khach-san/', alt: 'Mẫu minh họa sảnh khách sạn ven biển và hồ bơi' },
  { image: 'education', label: 'Giáo dục & đào tạo', question: 'Khóa học nào phù hợp với mục tiêu của tôi?', href: '/he-sinh-thai/giao-duc-y-te/', alt: 'Mẫu minh họa giảng viên hướng dẫn học viên trưởng thành' },
  { image: 'b2b', label: 'Dịch vụ B2B & phần mềm', question: 'Giải pháp nào phù hợp với quy mô công ty?', href: '/he-sinh-thai/b2b-saas/', alt: 'Mẫu minh họa đội ngũ doanh nghiệp trao đổi về phần mềm' },
  { image: 'healthcare', label: 'Y tế & chăm sóc sức khỏe', question: 'Tìm hiểu chuyên môn và dịch vụ ở đâu?', href: '/he-sinh-thai/giao-duc-y-te/', alt: 'Mẫu minh họa bác sĩ trao đổi với người đến tư vấn' },
  { image: 'property', label: 'Bất động sản', question: 'Cần kiểm tra thông tin gì trước khi chọn?', href: '/he-sinh-thai/bat-dong-san-tai-chinh/', alt: 'Mẫu minh họa khu căn hộ với sân vườn và lối đi' },
];

function card(item) {
  return `<li><a class="gx-industry-card" href="${e(item.href)}"><img src="/assets/images/industry-${item.image}.webp" alt="${e(item.alt)}" width="720" height="480" loading="lazy" decoding="async"><div><h3>${e(item.label)}</h3><p>“${e(item.question)}”</p><span>Xem hướng triển khai <span aria-hidden="true">↗</span></span></div></a></li>`;
}

export function renderHomeIndustries() {
  const second = [industries[3], industries[4], industries[5], industries[0], industries[1], industries[2]];
  return `<section class="gp-section gx-industries" id="geo-theo-nganh" aria-labelledby="home-industries" data-industries>
    <div class="gp-shell gx-industry-heading"><p class="gp-eyebrow">GEO THEO NGÀNH KINH DOANH</p><h2 id="home-industries">Khách mỗi ngành hỏi khác nhau.<br><em>Cách làm GEO cũng cần phù hợp.</em></h2><p>GEO PLUS xây bộ câu hỏi và chọn nội dung cần cải thiện theo sản phẩm, dịch vụ và cách khách hàng ra quyết định. Chọn lĩnh vực gần với doanh nghiệp bạn để xem thông tin nên làm rõ, nguồn cần kiểm chứng và hướng triển khai.</p><div class="gx-industry-toolbar"><span>Chọn ngành để xem cách tiếp cận</span><button type="button" class="gx-industry-toggle" data-industry-toggle aria-pressed="false" hidden>Dừng chuyển động</button></div></div>
    <div class="gx-industry-rails">${[industries, second].map((row, i) => `<div class="gx-industry-row" data-industry-row="${i}" role="region" aria-label="${i ? 'Thêm các lĩnh vực ứng dụng GEO' : 'Các lĩnh vực ứng dụng GEO'}" tabindex="0"><div class="gx-industry-track"><ul class="gx-industry-group">${row.map(card).join('')}</ul></div></div>`).join('')}</div>
    <div class="gp-shell gx-industry-bottom"><p>Ảnh và câu hỏi minh họa bằng AI, không phải dự án khách hàng.</p><div class="gp-actions"><a class="gp-button" href="/lien-he/">Trao đổi về ngành của bạn</a><a class="gp-text-link" href="/he-sinh-thai/">Xem giải pháp theo ngành</a></div></div>
  </section>`;
}
