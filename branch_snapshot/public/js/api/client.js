async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || 'Request failed.');
  }

  return payload.data;
}

function createQueryString(query = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, value);
    }
  });

  const result = searchParams.toString();
  return result ? `?${result}` : '';
}

export const api = {
  dashboard(mode) {
    return request(`/api/dashboard${createQueryString({ mode })}`);
  },

  getSubjects() {
    return request('/api/subjects');
  },

  createSubject(payload) {
    return request('/api/subjects', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  updateSubject(id, payload) {
    return request(`/api/subjects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  deleteSubject(id) {
    return request(`/api/subjects/${id}`, {
      method: 'DELETE'
    });
  },

  getTasks(filters = {}) {
    return request(`/api/tasks${createQueryString(filters)}`);
  },

  createTask(payload) {
    return request('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  updateTask(id, payload) {
    return request(`/api/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  deleteTask(id) {
    return request(`/api/tasks/${id}`, {
      method: 'DELETE'
    });
  },

  getNotes(query = '') {
    return request(`/api/notes${createQueryString({ query })}`);
  },

  createNote(payload) {
    return request('/api/notes', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  updateNote(id, payload) {
    return request(`/api/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  deleteNote(id) {
    return request(`/api/notes/${id}`, {
      method: 'DELETE'
    });
  },

  getSessions() {
    return request('/api/sessions');
  },

  createSession(payload) {
    return request('/api/sessions', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  getSettings() {
    return request('/api/settings');
  },

  updateSettings(payload) {
    return request('/api/settings', {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  }
};
