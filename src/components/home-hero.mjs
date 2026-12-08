/** Split hero with the supplied demonstration video. */
export function renderHomeHero() {
 return `<section class="hx hx-video" aria-labelledby="h1"><div class="gp-shell hv-grid">
 <div class="hv-copy"><h1 id="h1">Khách đang hỏi AI.<br>Thương hiệu bạn<br><em>có được nhắc tên?</em></h1>
 <p class="hv-lead">GEO PLUS kiểm tra thương hiệu trên AI, cải thiện nội dung và kỹ thuật website để AI có cơ sở hiểu đúng doanh nghiệp bạn. Bạn biết website đang thiếu gì và nên ưu tiên việc nào.</p>
 <div class="hv-conversion"><form class="hv-form" action="/lien-he/" method="get"><label class="sr-only" for="hero-website">Website của bạn</label><input id="hero-website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="Nhập website của bạn" required aria-describedby="hero-form-note"><button class="tbtn" type="submit">Nhận tư vấn</button></form><p id="hero-form-note" class="hv-form-note">Tiếp tục ở trang tư vấn để bổ sung tên và email.</p><a class="hv-service-link" href="/dich-vu-geo/">Khám phá 4 dịch vụ GEO <span aria-hidden="true">↗</span></a></div></div>
 <div class="hv-browser"><div class="hv-browser-bar"><span class="hv-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="hv-address" aria-hidden="true">yourwebsite.com</span></div><div class="hv-media"><video id="home-hero-video" width="1920" height="1080" src="/assets/videos/home-hero.mp4" poster="/assets/images/home-hero-poster.webp" muted loop playsinline preload="metadata" controls aria-label="Video minh họa trải nghiệm tìm kiếm bằng AI"></video><button class="hv-video-toggle" type="button" aria-controls="home-hero-video" hidden>Tạm dừng video</button></div></div>
 </div></section>`;
}
