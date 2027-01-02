const API_URL = 'http://localhost:8080/api/favourites';

const authFetch = (url, options = {}) => {
  const token = localStorage.getItem('token');

  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });
};

export const getFavourites = async () => {
  const response = await authFetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to load favourites');
  }

  return response.json();
};

export const addFavourite = async (projectId) => {
  const response = await authFetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ projectId })
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to add favourite');
  }

  return result;
};

// DELETE - Remove a project from favourites
export const removeFavourite = async (projectId) => {
  const response = await authFetch(`${API_URL}/${projectId}`, {
    method: 'DELETE'
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to remove favourite');
  }

  return result;
};

// PUT - Update the entire favourites list
export const updateFavourites = async (projects) => {
  const response = await authFetch(API_URL, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ projects })
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update favourites');
  }

  return result;
};