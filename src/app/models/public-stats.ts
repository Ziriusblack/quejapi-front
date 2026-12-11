/** Cifras agregadas de la home pública (GET /api/public/stats). */
export interface PublicStats {
  totalPqrs: number;
  closedPqrs: number;
  averageDaysToResolve: number;
  satisfactionRate: number;
}
