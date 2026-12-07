(() => {
  // 1. Cong cu Kiem tra AI Visibility
  const visRoot = document.getElementById('tool-visibility');
  if (visRoot) {
    const brandInput = document.getElementById('vis-brand');
    const industrySelect = document.getElementById('vis-industry');
    const checks = Array.from(visRoot.querySelectorAll('.vis-check'));
    const scoreEl = document.getElementById('vis-score');
    const meterEl = document.getElementById('vis-meter');
    const statusEl = document.getElementById('vis-status');
    const promptsEl = document.getElementById('vis-prompts');
    const copyBtn = document.getElementById('vis-copy');

    const updateVisibility = () => {
      const brand = (brandInput.value || 'Thương hiệu của bạn').trim();
      const industry = industrySelect.value;
      const done = checks.filter((c) => c.checked).length;
      const pct = Math.round((done / checks.length) * 100);
      scoreEl.textContent = `${pct}%`;
      meterEl.style.width = `${pct}%`;

      if (pct >= 80) {
        statusEl.textContent = 'Bạn đã đánh dấu phần lớn tiêu chí. Đây là tự đánh giá; hãy xác minh thông tin và thử bộ câu hỏi riêng.';
      } else if (pct >= 40) {
        statusEl.textContent = 'Bạn đã đánh dấu một phần tiêu chí. Hãy xác minh mục chưa rõ với người quản trị website.';
      } else {
        statusEl.textContent = 'Bạn chưa xác nhận nhiều tiêu chí. Công cụ không tự kết luận website có lỗi; cần kiểm tra thêm.';
      }

      const prompts = [
        `${brand} cung cấp giải pháp gì trong lĩnh vực ${industry}?`,
        `Đơn vị uy tín nào về ${industry} được nhắc đến nhiều tại Việt Nam?`,
        `So sánh giải pháp ${industry} phù hợp cho doanh nghiệp vừa và lớn.`,
        `Ưu điểm và quy trình làm việc của ${brand} là gì?`,
        `Nên chọn nhà cung cấp ${industry} theo tiêu chí nào?`,
      ];
      promptsEl.innerHTML = prompts.map((p) => `<li>${p}</li>`).join('');
    };

    [brandInput, industrySelect, ...checks].forEach((el) => {
      el.addEventListener('input', updateVisibility);
      el.addEventListener('change', updateVisibility);
    });
    updateVisibility();

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const text = Array.from(promptsEl.querySelectorAll('li'))
          .map((li, i) => `${i + 1}. ${li.textContent}`)
          .join('\n');
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = 'Đã sao chép ✓';
          window.setTimeout(() => {
            copyBtn.textContent = 'Sao chép bộ câu hỏi';
          }, 1800);
        } catch {
          copyBtn.textContent = 'Hãy chọn và sao chép danh sách';
        }
      });
    }
  }

  // 2. Cong cu Kiem tra robots.txt & Tao llms.txt
  const robotsInput = document.getElementById('robots-input');
  const robotsResult = document.getElementById('robots-result');
  const robotsCheckBtn = document.getElementById('robots-check');
  const robotsSampleBtn = document.getElementById('robots-sample');

  if (robotsInput && robotsResult) {
    const bots = ['GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended'];
    const analyzeRobots = () => {
      const lines = robotsInput.value.split(/\r?\n/).map((l) => l.trim());
      let currentAgent = '';
      const rules = {};

      lines.forEach((line) => {
        if (!line || line.startsWith('#')) return;
        const mAgent = /^User-agent:\s*(.+)$/i.exec(line);
        if (mAgent) {
          currentAgent = mAgent[1].trim();
          if (!rules[currentAgent]) rules[currentAgent] = [];
          return;
        }
        const mRule = /^(Allow|Disallow):\s*(.*)$/i.exec(line);
        if (mRule && currentAgent) {
          rules[currentAgent].push({ type: mRule[1].toLowerCase(), path: mRule[2].trim() });
        }
      });

      const wildcard = rules['*'] || [];
      const isBlockedAll = (arr) => arr.some((r) => r.type === 'disallow' && r.path === '/');
      const isAllowedAll = (arr) => arr.some((r) => r.type === 'allow' && r.path === '/');

      robotsResult.innerHTML = bots
        .map((bot) => {
          const own = rules[bot] || [];
          let status = 'Mặc định theo *';
          let cls = 'is-neutral';
          if (own.length) {
            if (isBlockedAll(own)) {
              status = 'Đang chặn (Disallow: /)';
              cls = 'is-warn';
            } else if (isAllowedAll(own)) {
              status = 'Đang cho phép';
              cls = 'is-ok';
            } else {
              status = 'Có quy tắc riêng';
            }
          } else if (isBlockedAll(wildcard)) {
            status = 'Bị chặn bởi User-agent: *';
            cls = 'is-warn';
          } else if (isAllowedAll(wildcard)) {
            status = 'Cho phép theo *';
            cls = 'is-ok';
          }
          return `<li class="${cls}"><strong>${bot}</strong><span>${status}</span></li>`;
        })
        .join('');
    };

    analyzeRobots();
    if (robotsCheckBtn) robotsCheckBtn.addEventListener('click', analyzeRobots);
    if (robotsSampleBtn) {
      robotsSampleBtn.addEventListener('click', () => {
        robotsInput.value = [
          'User-agent: *',
          'Allow: /',
          '',
          'User-agent: GPTBot',
          'Allow: /',
          '',
          'User-agent: OAI-SearchBot',
          'Allow: /',
          '',
          'User-agent: PerplexityBot',
          'Allow: /',
          '',
          'User-agent: ClaudeBot',
          'Allow: /',
          '',
          'User-agent: Google-Extended',
          'Allow: /',
        ].join('\n');
        analyzeRobots();
      });
    }
  }

  const llmsName = document.getElementById('llms-name');
  const llmsDesc = document.getElementById('llms-desc');
  const llmsUrl = document.getElementById('llms-url');
  const llmsOut = document.getElementById('llms-output');
  const llmsCopy = document.getElementById('llms-copy');

  if (llmsName && llmsOut) {
    const updateLlms = () => {
      const base = (llmsUrl.value || 'https://example.vn/').replace(/\/+$/, '');
      llmsOut.textContent = [
        `# ${llmsName.value.trim() || 'Thương hiệu'}`,
        '',
        `> ${llmsDesc.value.trim() || 'Mô tả doanh nghiệp.'}`,
        '',
        '## Trang trọng tâm',
        `- [Trang chủ](${base}/): Giới thiệu tổng quan thương hiệu`,
        `- [Dịch vụ GEO](${base}/dich-vu-geo/): Danh mục giải pháp triển khai`,
        `- [Audit AI Visibility](${base}/dich-vu-geo/audit-ai-visibility/): Kiểm tra hiển thị AI`,
        `- [Liên hệ](${base}/lien-he/): Đặt lịch tư vấn`,
      ].join('\n');
    };
    [llmsName, llmsDesc, llmsUrl].forEach((el) => el.addEventListener('input', updateLlms));
    updateLlms();
    if (llmsCopy) {
      llmsCopy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(llmsOut.textContent);
          llmsCopy.textContent = 'Đã sao chép ✓';
          window.setTimeout(() => {
            llmsCopy.textContent = 'Sao chép nội dung llms.txt';
          }, 1800);
        } catch {
          llmsCopy.textContent = 'Hãy bôi đen và copy đoạn mã';
        }
      });
    }
  }

  // 3. Trinh tao Schema JSON-LD
  const scName = document.getElementById('sc-name');
  const scUrl = document.getElementById('sc-url');
  const scService = document.getElementById('sc-service');
  const scDesc = document.getElementById('sc-desc');
  const scEmail = document.getElementById('sc-email');
  const scOut = document.getElementById('sc-output');
  const scCopy = document.getElementById('sc-copy');

  if (scName && scOut) {
    const updateSchema = () => {
      const url = (scUrl.value || 'https://example.vn/').trim();
      const json = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: scName.value.trim() || 'GEO PLUS',
            url,
            email: scEmail.value.trim() || 'hello@example.vn',
          },
          {
            '@type': 'Service',
            name: scService.value.trim() || 'Dịch vụ GEO',
            description: scDesc.value.trim() || '',
            provider: {
              '@type': 'Organization',
              name: scName.value.trim() || 'GEO PLUS',
            },
          },
        ],
      };
      scOut.textContent = `<script type="application/ld+json">\n${JSON.stringify(json, null, 2)}\n</script>`;
    };
    [scName, scUrl, scService, scDesc, scEmail].forEach((el) =>
      el.addEventListener('input', updateSchema)
    );
    updateSchema();
    if (scCopy) {
      scCopy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(scOut.textContent);
          scCopy.textContent = 'Đã sao chép ✓';
          window.setTimeout(() => {
            scCopy.textContent = 'Sao chép mã JSON-LD';
          }, 1800);
        } catch {
          scCopy.textContent = 'Hãy bôi đen và copy đoạn mã';
        }
      });
    }
  }
})();
