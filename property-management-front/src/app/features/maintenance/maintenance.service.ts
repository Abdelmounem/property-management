import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { MaintenanceTask } from '../../shared/models/maintenance.model';

@Injectable({ providedIn: 'root' })
export class MaintenanceService {
  private base = `${environment.apiBaseUrl}/maintenance`;

  constructor(private http: HttpClient) {}

  private normalize(raw: any): MaintenanceTask {
    if (!raw) return null as any;
    const r: any = raw;
    const taskId = Number(r.taskId ?? r.id ?? null);
    const id = taskId;
    const description = r.description ?? r.Description ?? '';
    let status = (r.status ?? r.Status ?? '').toString();
    
    const statusMapping: { [key: string]: string } = {
      'COMPLETED': 'COMPLETED',
      'IN_PROGRESS': 'IN_PROGRESS', 
      'PENDING': 'PENDING',
      'Completed': 'COMPLETED',
      'In Progress': 'IN_PROGRESS'
    };
    
    status = statusMapping[status] || status;
    const scheduledDate = r.scheduledDate ?? r.scheduled_date ?? r.ScheduledDate ?? null;
    const propertyId = r.property?.id ?? r.propertyId ?? r.property_id ?? null;
    return { taskId, id, description, status, scheduledDate, propertyId } as MaintenanceTask;
  }

  list(): Observable<MaintenanceTask[]> {
    return this.http.get<any>(this.base).pipe(
      map((res) => {
        let arr: any[] = [];
        if (Array.isArray(res)) arr = res;
        else if (Array.isArray(res.items)) arr = res.items;
        else if (Array.isArray(res.data)) arr = res.data;
        else if (Array.isArray(res.content)) arr = res.content;
        else if (res == null) arr = [];
        else arr = [res];
        return arr.map((r) => this.normalize(r));
      })
    );
  }

  get(id: number): Observable<MaintenanceTask> {
    const url = `${this.base}/${id}`;
    return this.http.get<any>(url).pipe(
      map((r) => this.normalize(r))
    );
  }

  create(payload: Partial<MaintenanceTask>) {
    return this.http.post<any>(this.base, payload).pipe(map((r) => this.normalize(r)));
  }

  update(id: number, payload: Partial<MaintenanceTask>) {
    return this.http.put<any>(`${this.base}/${id}`, payload).pipe(map((r) => this.normalize(r)));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
