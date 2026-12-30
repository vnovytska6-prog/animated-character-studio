const API_URL = 'http://localhost:8080/api/projects';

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


export const getProjects = async () => {
  const response = await authFetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to load animation projects');
  }

  return response.json();
};


export const getProjectById = async (id) => {
  const response = await authFetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Failed to load project details');
  }

  return response.json();
};


export const createProject = async (data) => {
  const response = await authFetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to create project');
  }

  return result;
};


export const deleteProject = async (id) => {
  const response = await authFetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error('Failed to delete project');
  }

  return response.json();
};


export const updateProject = async (id, data) => {
  const response = await authFetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update project');
  }

  return result;
};

// adding new scene to a project
export const addScene = async (projectId, sceneData) => {
  const response = await authFetch(
    `${API_URL}/${projectId}/scenes`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(sceneData)
    }
  );

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || 'Failed to add scene');
  }

  return result;
};

// update scene
export const updateScene = async (projectId, sceneId, data) => {
  const response = await authFetch(
    `${API_URL}/${projectId}/scenes/${sceneId}`,
    { method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    } );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update scene');}
  return result;
};

// deleting scene
export const deleteScene = async (projectId, sceneId) => {
  const response = await authFetch(
    `${API_URL}/${projectId}/scenes/${sceneId}`,
    { method: 'DELETE' } );
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to delete scene'); }
  return result;
};

// character to a scene
export const addCharacter = async (projectId, sceneId, data) => {
  const response = await authFetch(
    `${API_URL}/${projectId}/scenes/${sceneId}/characters`,
    { method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    } );
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to add character'); }
  return result;
};