import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Tenant } from '../../shared/models/tenant.model';

@Injectable({ providedIn: 'root' })
export class TenantsService {
  private base = `${environment.apiBaseUrl}/tenants`;

  constructor(private http: HttpClient) {}

  private normalize(raw: any): Tenant {
    if (!raw) return null as any;
    const t: any = raw;
    return {
      id: Number(t.id),
      name: t.name || '',
      email: t.email || '',
      phone: t.phone || '',
      leaseStart: t.lease_start || t.leaseStart || null,
      leaseEnd: t.lease_end || t.leaseEnd || null,
      paymentStatus: t.payment_status || t.paymentStatus || '',
      propertyId: Number(t.property_id) || null
    } as Tenant;
  }

  list(): Observable<Tenant[]> {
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

  get(id: number): Observable<Tenant> {
    const url = `${this.base}/${id}`;
    return this.http.get<any>(url).pipe(
      map((r) => this.normalize(r))
    );
  }

  create(payload: Partial<Tenant>) {
    return this.http.post<any>(this.base, payload).pipe(map((r) => this.normalize(r)));
  }

  update(id: number, payload: Partial<Tenant>) {
    return this.http.put<any>(`${this.base}/${id}`, payload).pipe(map((r) => this.normalize(r)));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
