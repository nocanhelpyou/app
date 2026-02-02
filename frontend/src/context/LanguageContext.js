import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      specifications: 'Specifications',
      contact: 'Contact',
    },
    // Home page
    home: {
      heroTitle: 'Premium Indonesian Spices for Global Markets',
      heroSubtitle: 'Your trusted partner for export-grade agricultural spices, sourced directly from Indonesia\'s finest farms.',
      ctaInquiry: 'Request a Quote',
      ctaProducts: 'View Products',
      introTitle: 'Excellence in Spice Export',
      introText: 'Hafizrecipe is an Indonesian-based supplier specializing in export-grade agricultural spices. We pride ourselves on stringent quality control, reliable sourcing from trusted farming communities, and consistent supply that meets international standards.',
      valueProps: {
        quality: {
          title: 'Quality Assured',
          text: 'Every batch undergoes rigorous quality inspection to ensure export-grade standards.',
        },
        sourcing: {
          title: 'Direct Sourcing',
          text: 'We work directly with Indonesian farmers to ensure freshness and fair trade practices.',
        },
        compliance: {
          title: 'International Compliance',
          text: 'Full documentation including COA and Phytosanitary Certificates available upon request.',
        },
        partnership: {
          title: 'Long-term Partnership',
          text: 'We build lasting relationships with transparency, reliability, and mutual growth.',
        },
      },
    },
    // About page
    about: {
      title: 'About Hafizrecipe',
      subtitle: 'Your Trusted Indonesian Spice Export Partner',
      profileTitle: 'Company Profile',
      profileText1: 'Hafizrecipe specializes in sourcing and supplying premium Indonesian spices for international markets. Established with a vision to bridge Indonesian agricultural excellence with global demand, we have built a reputation for reliability, quality, and professional service.',
      profileText2: 'We work closely with local farmers and processors across Java, Sumatra, and other key agricultural regions in Indonesia. This direct relationship ensures traceability, quality control from farm to shipment, and support for local farming communities.',
      missionTitle: 'Our Mission',
      missionText: 'To deliver the finest Indonesian spices to the world while maintaining the highest standards of quality, transparency, and sustainability. We are committed to building long-term partnerships based on trust and mutual success.',
      valuesTitle: 'Our Values',
      values: {
        quality: { title: 'Quality Excellence', text: 'Uncompromising standards in every shipment' },
        transparency: { title: 'Transparency', text: 'Clear communication and honest dealings' },
        sustainability: { title: 'Sustainability', text: 'Supporting local farmers and eco-friendly practices' },
        partnership: { title: 'Partnership', text: 'Building lasting business relationships' },
      },
    },
    // Products page
    products: {
      title: 'Our Products',
      subtitle: 'Premium Export-Grade Indonesian Spices',
      inquiryBtn: 'Request Quote',
      viewDetails: 'View Details',
    },
    // Specifications page
    specs: {
      title: 'Export Specifications',
      subtitle: 'Quality Standards & Documentation',
      tableTitle: 'General Export Specifications',
      headers: {
        parameter: 'Parameter',
        specification: 'Specification',
      },
      rows: {
        origin: { label: 'Origin', value: 'Indonesia' },
        quality: { label: 'Quality', value: 'Export Grade' },
        moisture: { label: 'Moisture Content', value: '≤ 10%' },
        processing: { label: 'Processing', value: 'Sun-dried or Machine-dried' },
        packaging: { label: 'Packaging', value: 'Bulk or Customized' },
        documentation: { label: 'Documentation', value: 'COA and Phytosanitary Certificate (available upon request)' },
      },
      certTitle: 'Certifications & Documentation',
      certText: 'We provide comprehensive documentation to facilitate smooth import processes for our international partners. All documentation is prepared in accordance with international trade standards and destination country requirements.',
      certItems: [
        'Certificate of Analysis (COA)',
        'Phytosanitary Certificate',
        'Certificate of Origin',
        'Packing List',
        'Commercial Invoice',
        'Bill of Lading',
      ],
    },
    // Contact page
    contact: {
      title: 'Contact Us',
      subtitle: 'We Welcome Your Inquiries',
      formTitle: 'Send Us a Message',
      businessTitle: 'Business Contact',
      contactPerson: 'Contact Person',
      email: 'Email',
      whatsapp: 'WhatsApp',
      closingText: 'We welcome inquiries from international buyers, distributors, and long-term business partners worldwide.',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        company: 'Company Name (Optional)',
        subject: 'Subject',
        message: 'Message',
        submit: 'Send Message',
        sending: 'Sending...',
      },
    },
    // Inquiry Modal
    inquiry: {
      title: 'Product Inquiry',
      subtitle: 'Request a quote for our products',
      form: {
        name: 'Full Name',
        company: 'Company Name',
        email: 'Email Address',
        phone: 'Phone Number (Optional)',
        product: 'Select Product',
        quantity: 'Quantity Required',
        message: 'Additional Message (Optional)',
        submit: 'Submit Inquiry',
        sending: 'Submitting...',
      },
      quantityOptions: [
        '1-5 Metric Tons',
        '5-10 Metric Tons',
        '10-20 Metric Tons',
        '20-50 Metric Tons',
        '50+ Metric Tons',
        'Custom Quantity',
      ],
    },
    // Newsletter
    newsletter: {
      title: 'Stay Updated',
      subtitle: 'Subscribe to our newsletter for market updates and new product announcements.',
      placeholder: 'Enter your email',
      submit: 'Subscribe',
      subscribing: 'Subscribing...',
      success: 'Successfully subscribed!',
      error: 'Subscription failed. Please try again.',
    },
    // Footer
    footer: {
      tagline: 'Your trusted partner for premium Indonesian spices.',
      quickLinks: 'Quick Links',
      contact: 'Contact Information',
      newsletter: 'Newsletter',
      copyright: '© 2024 Hafizrecipe. All rights reserved.',
    },
    // Toast messages
    toast: {
      inquirySuccess: 'Inquiry submitted successfully! We will contact you soon.',
      inquiryError: 'Failed to submit inquiry. Please try again.',
      contactSuccess: 'Message sent successfully! We will respond shortly.',
      contactError: 'Failed to send message. Please try again.',
      newsletterSuccess: 'Successfully subscribed to newsletter!',
      newsletterError: 'Failed to subscribe. Please try again.',
      newsletterExists: 'This email is already subscribed.',
    },
  },
  id: {
    // Navigation
    nav: {
      home: 'Beranda',
      about: 'Tentang Kami',
      products: 'Produk',
      specifications: 'Spesifikasi',
      contact: 'Kontak',
    },
    // Home page
    home: {
      heroTitle: 'Rempah Indonesia Premium untuk Pasar Global',
      heroSubtitle: 'Mitra terpercaya Anda untuk rempah-rempah pertanian kualitas ekspor, bersumber langsung dari pertanian terbaik Indonesia.',
      ctaInquiry: 'Minta Penawaran',
      ctaProducts: 'Lihat Produk',
      introTitle: 'Keunggulan dalam Ekspor Rempah',
      introText: 'Hafizrecipe adalah pemasok berbasis Indonesia yang mengkhususkan diri dalam rempah-rempah pertanian kualitas ekspor. Kami bangga dengan kontrol kualitas yang ketat, pengadaan yang andal dari komunitas petani terpercaya, dan pasokan konsisten yang memenuhi standar internasional.',
      valueProps: {
        quality: {
          title: 'Kualitas Terjamin',
          text: 'Setiap batch menjalani inspeksi kualitas ketat untuk memastikan standar kualitas ekspor.',
        },
        sourcing: {
          title: 'Pengadaan Langsung',
          text: 'Kami bekerja langsung dengan petani Indonesia untuk memastikan kesegaran dan praktik perdagangan yang adil.',
        },
        compliance: {
          title: 'Kepatuhan Internasional',
          text: 'Dokumentasi lengkap termasuk COA dan Sertifikat Phytosanitary tersedia berdasarkan permintaan.',
        },
        partnership: {
          title: 'Kemitraan Jangka Panjang',
          text: 'Kami membangun hubungan yang langgeng dengan transparansi, keandalan, dan pertumbuhan bersama.',
        },
      },
    },
    // About page
    about: {
      title: 'Tentang Hafizrecipe',
      subtitle: 'Mitra Ekspor Rempah Indonesia Terpercaya Anda',
      profileTitle: 'Profil Perusahaan',
      profileText1: 'Hafizrecipe mengkhususkan diri dalam pengadaan dan penyediaan rempah-rempah Indonesia premium untuk pasar internasional. Didirikan dengan visi untuk menjembatani keunggulan pertanian Indonesia dengan permintaan global, kami telah membangun reputasi untuk keandalan, kualitas, dan layanan profesional.',
      profileText2: 'Kami bekerja erat dengan petani dan pengolah lokal di seluruh Jawa, Sumatera, dan daerah pertanian utama lainnya di Indonesia. Hubungan langsung ini memastikan ketertelusuran, kontrol kualitas dari pertanian hingga pengiriman, dan dukungan untuk komunitas petani lokal.',
      missionTitle: 'Misi Kami',
      missionText: 'Mengantarkan rempah-rempah Indonesia terbaik ke dunia sambil mempertahankan standar tertinggi kualitas, transparansi, dan keberlanjutan. Kami berkomitmen untuk membangun kemitraan jangka panjang berdasarkan kepercayaan dan kesuksesan bersama.',
      valuesTitle: 'Nilai-Nilai Kami',
      values: {
        quality: { title: 'Keunggulan Kualitas', text: 'Standar tanpa kompromi di setiap pengiriman' },
        transparency: { title: 'Transparansi', text: 'Komunikasi yang jelas dan transaksi yang jujur' },
        sustainability: { title: 'Keberlanjutan', text: 'Mendukung petani lokal dan praktik ramah lingkungan' },
        partnership: { title: 'Kemitraan', text: 'Membangun hubungan bisnis yang langgeng' },
      },
    },
    // Products page
    products: {
      title: 'Produk Kami',
      subtitle: 'Rempah Indonesia Kualitas Ekspor Premium',
      inquiryBtn: 'Minta Penawaran',
      viewDetails: 'Lihat Detail',
    },
    // Specifications page
    specs: {
      title: 'Spesifikasi Ekspor',
      subtitle: 'Standar Kualitas & Dokumentasi',
      tableTitle: 'Spesifikasi Ekspor Umum',
      headers: {
        parameter: 'Parameter',
        specification: 'Spesifikasi',
      },
      rows: {
        origin: { label: 'Asal', value: 'Indonesia' },
        quality: { label: 'Kualitas', value: 'Kualitas Ekspor' },
        moisture: { label: 'Kadar Air', value: '≤ 10%' },
        processing: { label: 'Pengolahan', value: 'Pengeringan Matahari atau Mesin' },
        packaging: { label: 'Kemasan', value: 'Curah atau Disesuaikan' },
        documentation: { label: 'Dokumentasi', value: 'COA dan Sertifikat Phytosanitary (tersedia berdasarkan permintaan)' },
      },
      certTitle: 'Sertifikasi & Dokumentasi',
      certText: 'Kami menyediakan dokumentasi lengkap untuk memfasilitasi proses impor yang lancar bagi mitra internasional kami. Semua dokumentasi disiapkan sesuai dengan standar perdagangan internasional dan persyaratan negara tujuan.',
      certItems: [
        'Sertifikat Analisis (COA)',
        'Sertifikat Phytosanitary',
        'Sertifikat Asal',
        'Daftar Kemasan',
        'Invoice Komersial',
        'Bill of Lading',
      ],
    },
    // Contact page
    contact: {
      title: 'Hubungi Kami',
      subtitle: 'Kami Menyambut Pertanyaan Anda',
      formTitle: 'Kirim Pesan',
      businessTitle: 'Kontak Bisnis',
      contactPerson: 'Narahubung',
      email: 'Email',
      whatsapp: 'WhatsApp',
      closingText: 'Kami menyambut pertanyaan dari pembeli internasional, distributor, dan mitra bisnis jangka panjang di seluruh dunia.',
      form: {
        name: 'Nama Lengkap',
        email: 'Alamat Email',
        company: 'Nama Perusahaan (Opsional)',
        subject: 'Subjek',
        message: 'Pesan',
        submit: 'Kirim Pesan',
        sending: 'Mengirim...',
      },
    },
    // Inquiry Modal
    inquiry: {
      title: 'Pertanyaan Produk',
      subtitle: 'Minta penawaran untuk produk kami',
      form: {
        name: 'Nama Lengkap',
        company: 'Nama Perusahaan',
        email: 'Alamat Email',
        phone: 'Nomor Telepon (Opsional)',
        product: 'Pilih Produk',
        quantity: 'Kuantitas yang Dibutuhkan',
        message: 'Pesan Tambahan (Opsional)',
        submit: 'Kirim Pertanyaan',
        sending: 'Mengirim...',
      },
      quantityOptions: [
        '1-5 Metrik Ton',
        '5-10 Metrik Ton',
        '10-20 Metrik Ton',
        '20-50 Metrik Ton',
        '50+ Metrik Ton',
        'Kuantitas Kustom',
      ],
    },
    // Newsletter
    newsletter: {
      title: 'Tetap Terupdate',
      subtitle: 'Berlangganan newsletter kami untuk pembaruan pasar dan pengumuman produk baru.',
      placeholder: 'Masukkan email Anda',
      submit: 'Berlangganan',
      subscribing: 'Berlangganan...',
      success: 'Berhasil berlangganan!',
      error: 'Gagal berlangganan. Silakan coba lagi.',
    },
    // Footer
    footer: {
      tagline: 'Mitra terpercaya Anda untuk rempah-rempah Indonesia premium.',
      quickLinks: 'Tautan Cepat',
      contact: 'Informasi Kontak',
      newsletter: 'Newsletter',
      copyright: '© 2024 Hafizrecipe. Hak cipta dilindungi.',
    },
    // Toast messages
    toast: {
      inquirySuccess: 'Pertanyaan berhasil dikirim! Kami akan segera menghubungi Anda.',
      inquiryError: 'Gagal mengirim pertanyaan. Silakan coba lagi.',
      contactSuccess: 'Pesan berhasil dikirim! Kami akan segera merespons.',
      contactError: 'Gagal mengirim pesan. Silakan coba lagi.',
      newsletterSuccess: 'Berhasil berlangganan newsletter!',
      newsletterError: 'Gagal berlangganan. Silakan coba lagi.',
      newsletterExists: 'Email ini sudah berlangganan.',
    },
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'id' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
