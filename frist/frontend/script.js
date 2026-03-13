// Basic configuration
const API_BASE = '';

// Language translations (minimal UI text)
const translations = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_schedule: 'Yatra Schedule',
    nav_gallery: 'Gallery',
    nav_visitor: 'Visitor Info',
    nav_contact: 'Contact',
    nav_admin: 'Admin',
    hero_title: 'Aai Ekvira Devi Yatra 2026',
    hero_subtitle: 'Amode BK, Jalgaon, Maharashtra',
    hero_dates: '31 March 2026 & 1 April 2026',
    hero_cta: 'Plan Your Visit',
    countdown_title: 'Countdown to Yatra',
    countdown_days: 'Days',
    countdown_hours: 'Hours',
    countdown_minutes: 'Minutes',
    countdown_seconds: 'Seconds',
    about_title: 'About Aai Ekvira Devi',
    schedule_title: 'Yatra Schedule',
    gallery_title: 'Gallery',
    gallery_photos: 'Photos',
    gallery_videos: 'Videos',
    visitor_title: 'Visitor Information',
    visitor_railway_title: 'Nearest Railway Station',
    visitor_railway_value: 'Jalgaon Railway Station',
    visitor_transport_title: 'Transport',
    visitor_transport_value: 'Buses available from Jalgaon, Dharangaon and Amalner.',
    visitor_address_title: 'Address',
    visitor_address_value: '49CC+PJV, Amode Bk., Maharashtra 425002',
    announcements_title: 'Announcements',
    contact_title: 'Contact',
    contact_numbers_title: 'Contact Numbers',
    contact_form_title: 'Send a Message',
    contact_name_label: 'Name',
    contact_phone_label: 'Phone',
    contact_message_label: 'Message',
    contact_submit: 'Submit',
    social_title: 'Social Media',
    social_latest_video: 'Latest YouTube Video',
    admin_title: 'Admin Dashboard',
    admin_username_label: 'Username',
    admin_password_label: 'Password',
    admin_login_btn: 'Login',
    admin_logout_btn: 'Logout',
    admin_gallery_title: 'Manage Gallery',
    admin_media_type_label: 'Media Type',
    admin_media_title_label: 'Title',
    admin_media_file_label: 'Upload File (optional)',
    admin_media_url_label: 'YouTube / Media URL (optional)',
    admin_media_submit: 'Add to Gallery',
    admin_announcement_title: 'Add Announcement',
    admin_announcement_title_label: 'Title',
    admin_announcement_desc_label: 'Description',
    admin_announcement_date_label: 'Date',
    admin_announcement_submit: 'Add Announcement',
    admin_contacts_title: 'Contact Messages',
  },
  mr: {
    nav_home: 'मुख्यपृष्ठ',
    nav_about: 'देवी विषयी',
    nav_schedule: 'यात्रा कार्यक्रम',
    nav_gallery: 'फोटो / व्हिडिओ',
    nav_visitor: 'भेट देणाऱ्यांसाठी माहिती',
    nav_contact: 'संपर्क',
    nav_admin: 'प्रशासन',
    hero_title: 'आई एकवीरा देवी यात्रा २०२६',
    hero_subtitle: 'अमोडे बु., जळगाव, महाराष्ट्र',
    hero_dates: '३१ मार्च २०२६ आणि १ एप्रिल २०२६',
    hero_cta: 'यात्रेसाठी नियोजन करा',
    countdown_title: 'यात्रेसाठी उर्वरित वेळ',
    countdown_days: 'दिवस',
    countdown_hours: 'तास',
    countdown_minutes: 'मिनिटे',
    countdown_seconds: 'सेकंद',
    about_title: 'आई एकवीरा देवी विषयी',
    schedule_title: 'यात्रेचा कार्यक्रम',
    gallery_title: 'गॅलरी',
    gallery_photos: 'फोटो',
    gallery_videos: 'व्हिडिओ',
    visitor_title: 'भेट देणाऱ्यांसाठी माहिती',
    visitor_railway_title: 'जवळचे रेल्वे स्टेशन',
    visitor_railway_value: 'जळगाव रेल्वे स्टेशन',
    visitor_transport_title: 'वाहतूक',
    visitor_transport_value:
      'जळगाव, धरणगाव आणि अमळनेर येथून बस सेवा उपलब्ध आहे.',
    visitor_address_title: 'पत्ता',
    visitor_address_value: '४९सीसी+पीजेवी, अमोडे बु., महाराष्ट्र ४२५००२',
    announcements_title: 'जाहिराती',
    contact_title: 'संपर्क',
    contact_numbers_title: 'संपर्क क्रमांक',
    contact_form_title: 'संदेश पाठवा',
    contact_name_label: 'नाव',
    contact_phone_label: 'दूरध्वनी',
    contact_message_label: 'संदेश',
    contact_submit: 'सबमिट',
    social_title: 'सोशल मीडिया',
    social_latest_video: 'नवीनतम YouTube व्हिडिओ',
    admin_title: 'प्रशासन पॅनेल',
    admin_username_label: 'वापरकर्तानाव',
    admin_password_label: 'पासवर्ड',
    admin_login_btn: 'लॉगिन',
    admin_logout_btn: 'लॉगआउट',
    admin_gallery_title: 'गॅलरी व्यवस्थापन',
    admin_media_type_label: 'माध्यम प्रकार',
    admin_media_title_label: 'शीर्षक',
    admin_media_file_label: 'फाईल अपलोड (पर्यायी)',
    admin_media_url_label: 'YouTube / मीडिया URL (पर्यायी)',
    admin_media_submit: 'गॅलरीत जोडा',
    admin_announcement_title: 'जाहिरात जोडा',
    admin_announcement_title_label: 'शीर्षक',
    admin_announcement_desc_label: 'वर्णन',
    admin_announcement_date_label: 'तारीख',
    admin_announcement_submit: 'जाहिरात जोडा',
    admin_contacts_title: 'संपर्क संदेश',
  },
};

let currentLang = 'en';

function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function setupLanguageSwitcher() {
  const btnEn = document.getElementById('lang-en');
  const btnMr = document.getElementById('lang-mr');

  btnEn.addEventListener('click', () => {
    currentLang = 'en';
    btnEn.classList.add('active');
    btnMr.classList.remove('active');
    applyTranslations('en');
  });

  btnMr.addEventListener('click', () => {
    currentLang = 'mr';
    btnMr.classList.add('active');
    btnEn.classList.remove('active');
    applyTranslations('mr');
  });
}

// Countdown to 31 March 2026
function setupCountdown() {
  const targetDate = new Date('2026-03-31T00:00:00+05:30').getTime();

  function updateCountdown() {
    const now = Date.now();
    const distance = targetDate - now;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl) return;

    if (distance <= 0) {
      daysEl.textContent = '0';
      hoursEl.textContent = '0';
      minutesEl.textContent = '0';
      secondsEl.textContent = '0';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// API helpers
async function apiRequest(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data.message || 'Request failed';
    throw new Error(message);
  }
  return data;
}

// Contact form
function setupContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    const formData = new FormData(form);

    try {
      statusEl.textContent = currentLang === 'mr' ? 'सबमिट करत आहे...' : 'Submitting...';
      const body = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        message: formData.get('message'),
      };
      await apiRequest('/api/contact', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      statusEl.textContent =
        currentLang === 'mr'
          ? 'संदेश यशस्वीरीत्या पाठवला गेला.'
          : 'Message submitted successfully.';
      statusEl.classList.add('success');
      form.reset();
    } catch (err) {
      statusEl.textContent =
        currentLang === 'mr'
          ? 'काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.'
          : err.message || 'Something went wrong. Please try again.';
      statusEl.classList.add('error');
    }
  });
}

// Gallery + announcements + admin
let adminToken = null;

function getAuthHeaders() {
  if (!adminToken) return {};
  return { Authorization: `Bearer ${adminToken}` };
}

async function fetchGallery() {
  try {
    const items = await apiRequest('/api/gallery', { method: 'GET', headers: {} });
    renderGallery(items);
  } catch (err) {
    console.error('Error fetching gallery:', err);
  }
}

function renderGallery(items) {
  const photoContainer = document.getElementById('photo-gallery');
  const videoContainer = document.getElementById('video-gallery');
  if (!photoContainer || !videoContainer) return;

  photoContainer.innerHTML = '';
  videoContainer.innerHTML = '';

  items.forEach((item) => {
    if (item.mediaType === 'image') {
      const el = document.createElement('div');
      el.className = 'gallery-item';
      el.innerHTML = `
        <img src="${item.mediaURL}" alt="${item.title || 'Gallery image'}" />
        <div class="gallery-caption">${item.title || ''}</div>
      `;
      el.addEventListener('click', () => openImageLightbox(item.mediaURL));
      photoContainer.appendChild(el);
    } else if (item.mediaType === 'video') {
      const el = document.createElement('div');
      el.className = 'gallery-item';

      const isYouTube = /youtube\.com|youtu\.be/.test(item.mediaURL || '');
      let thumbnail = '';

      if (isYouTube) {
        const videoIdMatch =
          /(?:v=|\/)([0-9A-Za-z_-]{11})/.exec(item.mediaURL) ||
          /youtu\.be\/([0-9A-Za-z_-]{11})/.exec(item.mediaURL);
        const videoId = videoIdMatch && videoIdMatch[1];
        if (videoId) {
          thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        }
      }

      const poster = thumbnail || item.mediaURL;

      el.innerHTML = `
        <img src="${poster}" alt="${item.title || 'Gallery video'}" />
        <div class="video-play-overlay">
          <i class="fas fa-play-circle"></i>
        </div>
        <div class="gallery-caption">${item.title || ''}</div>
      `;
      el.addEventListener('click', () => openVideoModal(item.mediaURL, isYouTube));
      videoContainer.appendChild(el);
    }
  });
}

function openImageLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-image');
  if (!lb || !img) return;
  img.src = src;
  lb.classList.remove('hidden');
}

function setupLightbox() {
  const lb = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  if (!lb || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    lb.classList.add('hidden');
  });
  lb.addEventListener('click', (e) => {
    if (e.target === lb) {
      lb.classList.add('hidden');
    }
  });
}

function openVideoModal(url, isYouTube) {
  const modal = document.getElementById('video-modal');
  const frame = document.getElementById('video-frame');
  if (!modal || !frame) return;

  let src = url;
  if (isYouTube) {
    const match =
      /(?:v=|\/)([0-9A-Za-z_-]{11})/.exec(url) ||
      /youtu\.be\/([0-9A-Za-z_-]{11})/.exec(url);
    const id = match && match[1];
    if (id) {
      src = `https://www.youtube.com/embed/${id}`;
    }
  }

  frame.src = src;
  modal.classList.remove('hidden');
}

function setupVideoModal() {
  const modal = document.getElementById('video-modal');
  const closeBtn = document.getElementById('video-close');
  const frame = document.getElementById('video-frame');
  if (!modal || !closeBtn || !frame) return;

  function close() {
    modal.classList.add('hidden');
    frame.src = '';
  }

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      close();
    }
  });
}

async function fetchAnnouncements() {
  try {
    const data = await apiRequest('/api/announcements', { method: 'GET', headers: {} });
    renderAnnouncements(data);
  } catch (err) {
    console.error('Error fetching announcements:', err);
  }
}

function renderAnnouncements(items) {
  const container = document.getElementById('announcement-list');
  if (!container) return;
  container.innerHTML = '';

  if (!items || items.length === 0) {
    const p = document.createElement('p');
    p.textContent =
      currentLang === 'mr'
        ? 'सध्या कोणतीही जाहिरात उपलब्ध नाही.'
        : 'No announcements at the moment.';
    container.appendChild(p);
    return;
  }

  items.forEach((a) => {
    const card = document.createElement('div');
    card.className = 'announcement-card';
    const date = a.date ? new Date(a.date) : null;
    const dateStr = date ? date.toLocaleDateString(currentLang === 'mr' ? 'mr-IN' : 'en-IN') : '';
    card.innerHTML = `
      <h3>${a.title}</h3>
      <div class="announcement-date">${dateStr}</div>
      <p class="announcement-desc">${a.description}</p>
    `;
    container.appendChild(card);
  });
}

// Admin auth and forms
function setupAdminAuth() {
  const loginForm = document.getElementById('admin-login-form');
  const loginStatus = document.getElementById('admin-login-status');
  const panel = document.getElementById('admin-panel');
  const authBox = document.getElementById('admin-auth');
  const logoutBtn = document.getElementById('admin-logout');

  if (!loginForm || !panel || !authBox) return;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginStatus.textContent = '';
    loginStatus.className = 'form-status';

    const username = document.getElementById('admin-username').value.trim();
    const password = document.getElementById('admin-password').value;

    try {
      loginStatus.textContent = currentLang === 'mr' ? 'लॉगिन करत आहे...' : 'Logging in...';
      const data = await apiRequest('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      adminToken = data.token;
      loginStatus.textContent =
        currentLang === 'mr' ? 'लॉगिन यशस्वी.' : 'Logged in successfully.';
      loginStatus.classList.add('success');
      authBox.classList.add('hidden');
      panel.classList.remove('hidden');
      loadAdminData();
    } catch (err) {
      loginStatus.textContent =
        currentLang === 'mr'
          ? 'अवैध वापरकर्तानाव किंवा पासवर्ड.'
          : err.message || 'Invalid credentials.';
      loginStatus.classList.add('error');
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      adminToken = null;
      panel.classList.add('hidden');
      authBox.classList.remove('hidden');
    });
  }
}

async function loadAdminData() {
  await Promise.all([fetchGallery(), fetchAnnouncements(), fetchAdminContacts()]);
}

async function fetchAdminContacts() {
  const container = document.getElementById('admin-contacts-list');
  if (!container || !adminToken) return;

  try {
    const data = await apiRequest('/api/contact', {
      method: 'GET',
      headers: { ...getAuthHeaders() },
    });
    renderAdminContacts(data);
  } catch (err) {
    console.error('Error fetching contacts:', err);
  }
}

function renderAdminContacts(items) {
  const container = document.getElementById('admin-contacts-list');
  if (!container) return;

  if (!items || items.length === 0) {
    container.innerHTML =
      currentLang === 'mr'
        ? '<p>सध्या कोणतेही संदेश नाहीत.</p>'
        : '<p>No messages yet.</p>';
    return;
  }

  const rows = items
    .map((c) => {
      const date = c.createdAt ? new Date(c.createdAt) : null;
      const dateStr = date
        ? date.toLocaleString(currentLang === 'mr' ? 'mr-IN' : 'en-IN')
        : '';
      return `
        <tr>
          <td>${c.name}</td>
          <td>${c.phone}</td>
          <td>${c.message}</td>
          <td>${dateStr}</td>
        </tr>
      `;
    })
    .join('');

  container.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Phone</th>
          <th>Message</th>
          <th>Received At</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;
}

function setupGalleryForm() {
  const form = document.getElementById('gallery-form');
  const statusEl = document.getElementById('gallery-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!adminToken) {
      statusEl.textContent =
        currentLang === 'mr'
          ? 'कृपया प्रथम लॉगिन करा.'
          : 'Please login as admin first.';
      statusEl.className = 'form-status error';
      return;
    }
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    const mediaType = document.getElementById('mediaType').value;
    const title = document.getElementById('gallery-title').value;
    const fileInput = document.getElementById('mediaFile');
    const mediaURL = document.getElementById('mediaURL').value;

    const formData = new FormData();
    formData.append('mediaType', mediaType);
    if (title) formData.append('title', title);
    if (mediaURL) formData.append('mediaURL', mediaURL);
    if (fileInput.files[0]) {
      formData.append('mediaFile', fileInput.files[0]);
    }

    try {
      statusEl.textContent = currentLang === 'mr' ? 'जोडत आहे...' : 'Adding...';
      const url = `${API_BASE}/api/gallery`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
        },
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || 'Failed to add gallery item');
      }
      statusEl.textContent =
        currentLang === 'mr'
          ? 'गॅलरी मध्ये यशस्वीरीत्या जोडले.'
          : 'Added to gallery.';
      statusEl.classList.add('success');
      form.reset();
      fetchGallery();
    } catch (err) {
      statusEl.textContent = err.message || 'Failed to add gallery item.';
      statusEl.classList.add('error');
    }
  });
}

function setupAnnouncementForm() {
  const form = document.getElementById('announcement-form');
  const statusEl = document.getElementById('announcement-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!adminToken) {
      statusEl.textContent =
        currentLang === 'mr'
          ? 'कृपया प्रथम लॉगिन करा.'
          : 'Please login as admin first.';
      statusEl.className = 'form-status error';
      return;
    }
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    const title = document.getElementById('announcement-title').value;
    const description = document.getElementById('announcement-description').value;
    const date = document.getElementById('announcement-date').value;

    try {
      statusEl.textContent = currentLang === 'mr' ? 'जोडत आहे...' : 'Adding...';
      await apiRequest('/api/announcements', {
        method: 'POST',
        headers: { ...getAuthHeaders() },
        body: JSON.stringify({ title, description, date }),
      });
      statusEl.textContent =
        currentLang === 'mr'
          ? 'जाहिरात यशस्वीरीत्या जोडली.'
          : 'Announcement added.';
      statusEl.classList.add('success');
      form.reset();
      fetchAnnouncements();
    } catch (err) {
      statusEl.textContent = err.message || 'Failed to add announcement.';
      statusEl.classList.add('error');
    }
  });
}

// Gallery tab switching
function setupGalleryTabs() {
  const tabs = document.querySelectorAll('.gallery-tab');
  const photos = document.getElementById('photo-gallery');
  const videos = document.getElementById('video-gallery');
  if (!tabs.length || !photos || !videos) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.getAttribute('data-target');
      if (target === 'photos') {
        photos.classList.remove('hidden');
        videos.classList.add('hidden');
      } else {
        videos.classList.remove('hidden');
        photos.classList.add('hidden');
      }
    });
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations('en');
  setupLanguageSwitcher();
  setupCountdown();
  setupContactForm();
  setupGalleryTabs();
  setupLightbox();
  setupVideoModal();
  setupAdminAuth();
  setupGalleryForm();
  setupAnnouncementForm();
  fetchGallery();
  fetchAnnouncements();
});

