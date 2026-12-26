import { store } from './store.js';
import { ApiError } from './errors.js';

function find(projectId) {
  const project = store.projects.find((p) => p.id === projectId);
  if (!project) throw new ApiError(404, 'PROJECT_NOT_FOUND');
  return project;
}

export function listProjects() {
  return store.projects.filter((p) => !p.archived);
}

export function setPinned(projectId, pinned) {
  find(projectId).pinned = pinned;
}

// Permanent: the project and its files are gone.
export function deleteProject(projectId) {
  find(projectId);
  store.projects = store.projects.filter((p) => p.id !== projectId);
  store.reports = store.reports.filter((r) => r.project_id !== projectId);
}
