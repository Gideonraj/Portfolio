/**
 * API Service for Portfolio REST API
 */

const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'gideonraj.com' ||
     window.location.hostname === 'www.gideonraj.com' ||
     window.location.port === '5173')
  ) {
    return '/api';
  }
  return '/Portfolie/backend/api';
};

export const API_BASE_URL = getApiBaseUrl();

let csrfToken = null;

export const setCsrfToken = (token) => {
  csrfToken = token;
};

export const getCsrfToken = () => csrfToken;

/**
 * Universal Fetch wrapper with credentials & error handling
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const headers = {
    ...(options.headers || {})
  };

  if (csrfToken && !headers['X-CSRF-Token']) {
    headers['X-CSRF-Token'] = csrfToken;
  }

  if (options.body && !(options.body instanceof FormData) && typeof options.body === 'object') {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }

  const config = {
    ...options,
    headers,
    credentials: 'include'
  };

  try {
    const res = await fetch(url, config);
    const contentType = res.headers.get('content-type') || '';
    
    // Check if the response is JSON
    let data = null;
    if (contentType.includes('application/json')) {
      data = await res.json().catch(() => null);
    } else {
      const text = await res.text().catch(() => '');
      try {
        data = JSON.parse(text);
      } catch (e) {
        data = null;
      }
    }

    // If an API endpoint returned HTML or non-JSON (e.g. 404 falling back to index.html)
    if (!data) {
      const isHtml = contentType.includes('text/html');
      const errorMsg = isHtml
        ? `Backend API not reachable. The server returned HTML instead of JSON for ${endpoint}. Please ensure the backend folder is uploaded.`
        : `Invalid response from API (${res.status} ${res.statusText})`;
      const errorObj = new Error(errorMsg);
      errorObj.status = res.status;
      throw errorObj;
    }

    if (!res.ok) {
      const errorMsg = data?.message || `Request failed with status ${res.status}`;
      const errorObj = new Error(errorMsg);
      errorObj.status = res.status;
      errorObj.errors = data?.errors || null;
      throw errorObj;
    }

    if (data?.data?.csrf_token) {
      setCsrfToken(data.data.csrf_token);
    }

    return data;
  } catch (err) {
    throw err;
  }
}

export const api = {
  // Public Data
  getProfile: () => request('/profile'),
  getHero: () => request('/hero'),
  getAbout: () => request('/about'),
  getSettings: () => request('/settings'),
  getSocialLinks: () => request('/social-links'),
  getProjects: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/projects${query ? `?${query}` : ''}`);
  },
  getProject: (id) => request(`/projects/${id}`),
  getSkills: () => request('/skills'),
  getExperience: () => request('/experience'),
  getEducation: () => request('/education'),
  getCertifications: () => request('/certifications'),
  submitMessage: (data) => request('/messages', { method: 'POST', body: data }),

  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
  getMe: () => request('/auth/me'),
  logout: () => request('/auth/logout', { method: 'POST' }),

  // Admin Overview
  getDashboardStats: () => request('/admin/dashboard'),

  // Admin Profile & Sections
  updateProfile: (data) => request('/admin/profile', { method: 'PUT', body: data }),
  updateHero: (data) => request('/admin/hero', { method: 'PUT', body: data }),
  updateAbout: (data) => request('/admin/about', { method: 'PUT', body: data }),
  updateSettings: (data) => request('/admin/settings', { method: 'PUT', body: data }),

  // Admin Social Links
  createSocialLink: (data) => request('/admin/social-links', { method: 'POST', body: data }),
  updateSocialLink: (id, data) => request(`/admin/social-links/${id}`, { method: 'PUT', body: data }),
  deleteSocialLink: (id) => request(`/admin/social-links/${id}`, { method: 'DELETE' }),

  // Admin Projects
  createProject: (data) => request('/admin/projects', { method: 'POST', body: data }),
  updateProject: (id, data) => request(`/admin/projects/${id}`, { method: 'PUT', body: data }),
  deleteProject: (id) => request(`/admin/projects/${id}`, { method: 'DELETE' }),

  // Admin Skills
  createSkill: (data) => request('/admin/skills', { method: 'POST', body: data }),
  updateSkill: (id, data) => request(`/admin/skills/${id}`, { method: 'PUT', body: data }),
  deleteSkill: (id) => request(`/admin/skills/${id}`, { method: 'DELETE' }),

  // Admin Experience
  createExperience: (data) => request('/admin/experience', { method: 'POST', body: data }),
  updateExperience: (id, data) => request(`/admin/experience/${id}`, { method: 'PUT', body: data }),
  deleteExperience: (id) => request(`/admin/experience/${id}`, { method: 'DELETE' }),

  // Admin Education
  createEducation: (data) => request('/admin/education', { method: 'POST', body: data }),
  updateEducation: (id, data) => request(`/admin/education/${id}`, { method: 'PUT', body: data }),
  deleteEducation: (id) => request(`/admin/education/${id}`, { method: 'DELETE' }),

  // Admin Certifications
  createCertification: (data) => request('/admin/certifications', { method: 'POST', body: data }),
  updateCertification: (id, data) => request(`/admin/certifications/${id}`, { method: 'PUT', body: data }),
  deleteCertification: (id) => request(`/admin/certifications/${id}`, { method: 'DELETE' }),

  // Admin Messages
  getMessages: (status = '') => {
    const query = status ? `?status=${status}` : '';
    return request(`/admin/messages${query}`);
  },
  updateMessageStatus: (id, status) => request(`/admin/messages/${id}`, { method: 'PUT', body: { status } }),
  deleteMessage: (id) => request(`/admin/messages/${id}`, { method: 'DELETE' }),

  // Admin File Uploads
  uploadFile: (file, type = 'project') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return request('/admin/upload', {
      method: 'POST',
      body: formData
    });
  }
};
