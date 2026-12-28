export const getProjects = async () => {
  const response = await fetch('http://localhost:8080/api/projects');

  if (!response.ok) {
    throw new Error('Failed to load animation projects');
  }

  return response.json();
};

export const getProjectById = async (id) => {
  const response = await fetch(
    `http://localhost:8080/api/projects/${id}`
  );

  if (!response.ok) {
    throw new Error('Failed to load project details');
  }

  return response.json();
};