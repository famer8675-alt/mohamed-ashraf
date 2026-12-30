document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. الدخلة الأسطورية (مع حماية Fallback)
     ========================================= */
  const royalGate = document.getElementById('royal-gate');

  const openGate = () => {
    if (!royalGate || royalGate.classList.contains('open')) return;
    royalGate.classList.add('open');
    setTimeout(() => {
      royalGate.classList.add('done');
    }, 1250);
  };

  // فتح البوابة بعد 2.3 ثانية لإعطاء إحساس فخم
  setTimeout(openGate, 2300);

  // حماية إضافية لو حصل أي تأخير في المتصفح
  window.addEventListener('load', () => {
    setTimeout(openGate, 2500);
  });

  /* =========================================
     2. جزيئات الغبار الذهبي في الخلفية
     ========================================= */
  const canvas = document.getElementById('gold-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 600 ? 22 : 42;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.9 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -Math.random() * 0.35 - 0.1,
        alpha: Math.random() * 0.65 + 0.2
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 226, 122, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(animate);
    };
    animate();
  }

  /* =========================================
     3. أنيميشن الظهور عند التمرير
     ========================================= */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));

  /* =========================================
     4. إشعار Toast سريع
     ========================================= */
  const toast = document.getElementById('toast');
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  };

  /* =========================================
     5. زر حفظ جهة الاتصال (VCF)
     ========================================= */
  const saveContactBtn = document.getElementById('save-contact-btn');
  if (saveContactBtn) {
    saveContactBtn.addEventListener('click', () => {
      const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:أشرف;محمد;;;',
        'FN:أ/ محمد أشرف - معلم الدراسات الاجتماعية',
        'TEL;TYPE=CELL:+201126372172',
        'URL:https://www.facebook.com/share/1FpiEGYtJA/',
        'NOTE:المرحلتين الابتدائية والإعدادية - التاريخ للصف الأول الثانوي - دفعة 2027',
        'END:VCARD'
      ].join('\n');

      const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Mr-Mohamed-Ashraf.vcf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('تم تحميل جهة الاتصال بنجاح');
    });
  }

  /* =========================================
     6. زر مشاركة الصفحة
     ========================================= */
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'أ/ محمد أشرف | معلم الدراسات الاجتماعية',
        text: 'الموقع الرسمي للأستاذ محمد أشرف - دفعة 2027',
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          // تجاهل لو المستخدم ألغى المشاركة
        }
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        showToast('تم نسخ رابط الموقع بنجاح');
      } else {
        showToast('انسخ الرابط من أعلى المتصفح');
      }
    });
  }

  /* تحديث السنة تلقائياً */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});