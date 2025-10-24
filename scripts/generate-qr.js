const QRCode = require('qrcode');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// قائمة الروابط التي سيتم توليد QR لها
const links = [
  { name: "whatsapp-main", url: "https://wa.me/201274418730" },
  { name: "call-osoul-main", url: "tel:+201274418730" },
  { name: "call-osoul-extra", url: "tel:+201128825558" },
  { name: "call-district1", url: "tel:+201003550321" },
  { name: "call-district5", url: "tel:+201026040891" },
  { name: "facebook", url: "https://www.facebook.com/DIAA.PHARMACY.OBOUR" },
  { name: "instagram", url: "https://www.instagram.com/deyaa.pharmacies/" },
  { name: "tiktok", url: "https://www.tiktok.com/@diaapharmacies" },
  { name: "map-hijaz", url: "https://www.google.com/maps/search/?api=1&query=30.23651068947,31.47121484480932" },
  { name: "map-osoul", url: "https://www.google.com/maps/search/?api=1&query=30.236844554044502,31.470526791084374" },
  { name: "map-district5", url: "https://www.google.com/maps/search/?api=1&query=30.22289107636279,31.480703651781663" }
];

// إعدادات QR
const qrOptions = {
  errorCorrectionLevel: 'H',
  margin: 2,
  color: {
    dark: '#0F172A',
    light: '#FFFFFF'
  },
  width: 512
};

// التأكد من وجود مجلد QR
const qrDir = path.join(__dirname, '..', 'assets', 'qr');
if (!fs.existsSync(qrDir)) {
  fs.mkdirSync(qrDir, { recursive: true });
  console.log('✓ تم إنشاء مجلد assets/qr/');
}

// دالة توليد QR
async function generateQR(linkObj) {
  const { name, url } = linkObj;
  const svgPath = path.join(qrDir, `${name}.svg`);
  const pngPath = path.join(qrDir, `${name}.png`);

  try {
    // توليد SVG
    const svgString = await QRCode.toString(url, {
      ...qrOptions,
      type: 'svg'
    });
    fs.writeFileSync(svgPath, svgString);

    // توليد PNG باستخدام qrcode مباشرة
    await QRCode.toFile(pngPath, url, qrOptions);

    console.log(`✓ تم توليد QR: ${name}.svg + ${name}.png`);
  } catch (error) {
    console.error(`✗ خطأ في توليد ${name}:`, error.message);
  }
}

// توليد جميع أكواد QR
async function generateAll() {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('بدء توليد أكواد QR لصيدليات ضياء الدين');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  for (const link of links) {
    await generateQR(link);
  }

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`✓ اكتمل توليد ${links.length} كود QR بنجاح!`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

// تشغيل السكريبت
generateAll().catch(console.error);


