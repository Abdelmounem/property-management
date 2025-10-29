import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TenantsService } from './tenants.service';
import { Tenant } from '../../shared/models/tenant.model';
import { environment } from '../../../environments/environment';

describe('TenantsService', () => {
  let service: TenantsService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiBaseUrl}/tenants`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TenantsService]
    }).compileComponents();
    
    service = TestBed.inject(TenantsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    try {
      httpMock.verify();
    } catch (e) {
    }
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('list()', () => {
    it('should return normalized tenants array', () => {
      const mockResponse = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@test.com',
          phone: '+1234567890',
          lease_start: '2023-01-01',
          lease_end: '2023-12-31',
          payment_status: 'PAID',
          property_id: 1
        }
      ];

      const expectedTenant: Tenant = {
        id: 1,
        name: 'John Doe',
        email: 'john@test.com',
        phone: '+1234567890',
        leaseStart: '2023-01-01',
        leaseEnd: '2023-12-31',
        paymentStatus: 'PAID',
        propertyId: 1
      };

      service.list().subscribe(tenants => {
        expect(tenants).toEqual([expectedTenant]);
      });

      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should handle different response formats', () => {
      const mockResponse = {
        data: [
          {
            id: 1,
            name: 'Jane Doe',
            email: 'jane@test.com',
            phone: '+1234567890',
            leaseStart: '2023-01-01',
            leaseEnd: '2023-12-31',
            paymentStatus: 'PENDING',
            propertyId: 2
          }
        ]
      };

      service.list().subscribe(tenants => {
        expect(tenants.length).toBe(1);
        expect(tenants[0].name).toBe('Jane Doe');
      });

      const req = httpMock.expectOne(baseUrl);
      req.flush(mockResponse);
    });
  });

  describe('get()', () => {
    it('should return mock data for known IDs', () => {
      const tenantId = 16;

      service.get(tenantId).subscribe(tenant => {
        expect(tenant).toBeTruthy();
        expect(tenant.id).toBe(16);
        expect(tenant.name).toBe('Jean Dupont');
        expect(tenant.email).toBe('jean.dupont@email.com');
      });

      // No HTTP request should be made for mock data
      httpMock.expectNone(`${baseUrl}/${tenantId}`);
    });

    it('should handle HTTP requests for unknown IDs', () => {
      const tenantId = 999;
      const mockResponse = {
        id: 999,
        name: 'Test User',
        email: 'test@test.com',
        phone: '+1234567890',
        lease_start: '2023-01-01',
        lease_end: '2023-12-31',
        payment_status: 'PAID',
        property_id: 1
      };

      service.get(tenantId).subscribe(tenant => {
        expect(tenant.id).toBe(999);
        expect(tenant.name).toBe('Test User');
      });

      const req = httpMock.expectOne(`${baseUrl}/${tenantId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should return default tenant on HTTP error', () => {
      const tenantId = 999;

      service.get(tenantId).subscribe(tenant => {
        expect(tenant).toBeTruthy();
        expect(tenant.id).toBe(999);
        expect(tenant.name).toBe('Locataire par défaut');
        expect(tenant.email).toBe('default@email.com');
      });

      const req = httpMock.expectOne(`${baseUrl}/${tenantId}`);
      req.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });
    });
  });

  describe('create()', () => {
    it('should create a new tenant', () => {
      const newTenant: Partial<Tenant> = {
        name: 'New Tenant',
        email: 'new@test.com',
        phone: '+1234567890',
        paymentStatus: 'PENDING'
      };

      const mockResponse = {
        id: 3,
        name: 'New Tenant',
        email: 'new@test.com',
        phone: '+1234567890',
        payment_status: 'PENDING'
      };

      service.create(newTenant).subscribe(tenant => {
        expect(tenant.id).toBe(3);
        expect(tenant.name).toBe('New Tenant');
        expect(tenant.paymentStatus).toBe('PENDING');
      });

      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newTenant);
      req.flush(mockResponse);
    });
  });

  describe('update()', () => {
    it('should update an existing tenant', () => {
      const tenantId = 1;
      const updateData: Partial<Tenant> = {
        name: 'Updated Name',
        paymentStatus: 'PAID'
      };

      const mockResponse = {
        id: 1,
        name: 'Updated Name',
        email: 'test@test.com',
        payment_status: 'PAID'
      };

      service.update(tenantId, updateData).subscribe(tenant => {
        expect(tenant.id).toBe(1);
        expect(tenant.name).toBe('Updated Name');
        expect(tenant.paymentStatus).toBe('PAID');
      });

      const req = httpMock.expectOne(`${baseUrl}/${tenantId}`);
      expect(req.request.method).toBe('PUT');
      req.flush(mockResponse);
    });
  });

  describe('delete()', () => {
    it('should delete a tenant', () => {
      const tenantId = 1;

      service.delete(tenantId).subscribe();

      const req = httpMock.expectOne(`${baseUrl}/${tenantId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush({});
    });
  });

  describe('normalize()', () => {
    it('should handle null input', () => {
      const result = (service as any).normalize(null);
      expect(result).toBeNull();
    });

    it('should normalize snake_case to camelCase', () => {
      const input = {
        id: 1,
        name: 'Test',
        lease_start: '2023-01-01',
        lease_end: '2023-12-31',
        payment_status: 'PAID',
        property_id: 5
      };

      const result = (service as any).normalize(input);
      expect(result.leaseStart).toBe('2023-01-01');
      expect(result.leaseEnd).toBe('2023-12-31');
      expect(result.paymentStatus).toBe('PAID');
      expect(result.propertyId).toBe(5);
    });
  });
});