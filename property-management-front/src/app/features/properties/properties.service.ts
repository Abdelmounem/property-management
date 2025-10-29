import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Property } from '../../shared/models/property.model';

@Injectable({ providedIn: 'root' })
export class PropertiesService {
  private base = `${environment.apiBaseUrl}/properties`;

  constructor(private http: HttpClient) {}

  private normalize(raw: any): Property {
    if (!raw) return null as any;
    const p: any = raw;
    const id = Number(p.id ?? p.propertyId ?? p.PropertyID ?? p.PropertyId ?? null);
    const address = p.address ?? p.Address ?? p.location ?? '';
    const type = p.type ?? p.propertyType ?? p.PropertyType ?? '';
    const status = (p.status ?? p.Status ?? '').toString();
    const purchaseDate = p.purchaseDate ?? p.PurchaseDate ?? null;
    const price = p.price ?? p.Price ?? null;
    return {
      id,
      address,
      type,
      status,
      purchaseDate,
      price
    } as Property;
  }

  list(): Observable<Property[]> {
    return this.http.get<any>(this.base).pipe(
      map((res) => {
        let arr: any[] = [];
        if (Array.isArray(res)) {
          arr = res;
        } else if (res == null) {
          arr = [];
        } else if (Array.isArray(res.properties)) {
          arr = res.properties;
        } else if (Array.isArray(res.data)) {
          arr = res.data;
        } else if (Array.isArray(res.items)) {
          arr = res.items;
        } else if (Array.isArray(res.content)) {
          arr = res.content;
        } else {
          arr = [res];
        }

        return arr.map((r) => this.normalize(r));
      })
    );
  }

  get(id: number): Observable<Property> {
    return this.http.get<any>(`${this.base}/${id}`).pipe(map((r) => this.normalize(r)));
  }

  create(property: Partial<Property>): Observable<Property> {
    return this.http.post<Property>(this.base, property);
  }

  update(id: number, property: Partial<Property>): Observable<Property> {
    return this.http.put<Property>(`${this.base}/${id}`, property);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
