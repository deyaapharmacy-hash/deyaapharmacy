// ========================================
// صيدليات ضياء الدين - وظائف JavaScript
// ========================================

// العدّ التنازلي حتى 1 ديسمبر 2025
function initCountdown() {
  const countdownElements = {
    days: document.getElementById('d'),
    hours: document.getElementById('h'),
    minutes: document.getElementById('m'),
    seconds: document.getElementById('s')
  };

  // التحقق من وجود عناصر العدّ التنازلي
  if (!countdownElements.days || !countdownElements.hours || 
      !countdownElements.minutes || !countdownElements.seconds) {
    return; // إنهاء الدالة إذا لم تكن في الصفحة الرئيسية
  }

  const targetDate = new Date('2025-12-01T00:00:00').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      // انتهى العد التنازلي
      countdownElements.days.textContent = '0';
      countdownElements.hours.textContent = '0';
      countdownElements.minutes.textContent = '0';
      countdownElements.seconds.textContent = '0';
      return;
    }

    // الحسابات
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // تحديث العناصر
    countdownElements.days.textContent = days;
    countdownElements.hours.textContent = hours.toString().padStart(2, '0');
    countdownElements.minutes.textContent = minutes.toString().padStart(2, '0');
    countdownElements.seconds.textContent = seconds.toString().padStart(2, '0');
  }

  // تحديث فوري ثم كل ثانية
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// تحسين أداء الفيديو
function optimizeVideo() {
  const video = document.querySelector('.hero-video');
  
  if (!video) return;

  // إضافة معالجة للأخطاء
  video.addEventListener('error', function(e) {
    console.warn('خطأ في تحميل الفيديو:', e);
    // إخفاء الفيديو وإظهار الخلفية الاحتياطية
    video.style.display = 'none';
  });

  // تشغيل الفيديو بعد التحميل
  video.addEventListener('loadeddata', function() {
    video.play().catch(function(error) {
      console.warn('لم يتمكن المتصفح من تشغيل الفيديو تلقائيًا:', error);
    });
  });
}

// تفعيل الرابط النشط في القائمة
function highlightActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (linkPath === currentPath || (currentPath === '/' && linkPath.includes('index.html'))) {
      link.classList.add('active');
    }
  });
}

// تحسين الأداء: Lazy loading للصور
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  } else {
    // احتياطي للمتصفحات القديمة
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
}

// تحسين تجربة زر واتساب العائم
function enhanceWhatsAppButton() {
  const fabButton = document.querySelector('.fab');
  
  if (!fabButton) return;

  // إضافة أيقونة واتساب
  if (!fabButton.querySelector('svg') && !fabButton.textContent.includes('📱')) {
    fabButton.innerHTML = '📱<span style="font-size: 0.75rem; display: block; margin-top: 2px;">واتساب</span>';
  }

  // تأثير نبض خفيف
  fabButton.style.animation = 'pulse 2s infinite';
  
  // إضافة keyframe للتأثير
  if (!document.querySelector('#pulse-animation')) {
    const style = document.createElement('style');
    style.id = 'pulse-animation';
    style.textContent = `
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
    `;
    document.head.appendChild(style);
  }
}

// تحسين إمكانية الوصول (Accessibility)
function enhanceAccessibility() {
  // إضافة تسميات ARIA للأزرار التي ليس لها نص
  const buttons = document.querySelectorAll('button:not([aria-label]), a.btn:not([aria-label])');
  
  buttons.forEach(button => {
    if (!button.textContent.trim() && !button.getAttribute('aria-label')) {
      const title = button.getAttribute('title');
      if (title) {
        button.setAttribute('aria-label', title);
      }
    }
  });
}

// تحذير إذا كان الفيديو غير موجود
function checkVideoFile() {
  const video = document.querySelector('.hero-video');
  if (!video) return;

  const videoSrc = video.getAttribute('src');
  
  fetch(videoSrc, { method: 'HEAD' })
    .catch(() => {
      console.warn(`تحذير: ملف الفيديو غير موجود: ${videoSrc}`);
      console.warn('الرجاء التأكد من نسخ ملف vedio.mp4 إلى مجلد assets/');
    });
}

// تهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
  initCountdown();
  optimizeVideo();
  highlightActiveNav();
  lazyLoadImages();
  enhanceWhatsAppButton();
  enhanceAccessibility();
  checkVideoFile();
});

// تهيئة إضافية عند اكتمال التحميل الكامل
window.addEventListener('load', function() {
  // إخفاء شاشة التحميل إذا وُجدت
  const loader = document.querySelector('.loader');
  if (loader) {
    loader.style.opacity = '0';
    setTimeout(() => loader.remove(), 300);
  }
});

// معالجة الأخطاء العامة
window.addEventListener('error', function(e) {
  if (e.target.tagName === 'IMG') {
    console.warn('خطأ في تحميل صورة:', e.target.src);
    // يمكن إضافة صورة احتياطية هنا
  }
});


