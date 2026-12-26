import { store } from './store.js';
import { charge, REPORT_COST } from './credits.js';
import { ApiError } from './errors.js';

export function listReports() {
  return store.reports;
}

export function generateReport(projectId) {
  const project = store.projects.find((p) => p.id === projectId && !p.archived);
  if (!project) throw new ApiError(404, 'PROJECT_NOT_FOUND');
  charge(REPORT_COST);
  const report = { id: `r_${store.reports.length + 1}`, project_id: projectId, title: project.name };
  store.reports.push(report);
  return report;
}

export function reportPdf(reportId) {
  const report = store.reports.find((r) => r.id === reportId);
  if (!report) throw new ApiError(404, 'REPORT_NOT_FOUND');
  return Buffer.from(`%PDF-1.4\n% ${report.title}\n`);
}
