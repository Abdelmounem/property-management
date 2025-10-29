import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PropertiesService } from './properties.service';
import { Property } from '../../shared/models/property.model';
import { environment } from '../../../environments/environment';

describe('PropertiesService', () => {
  let service: PropertiesService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiBaseUrl}/properties`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PropertiesService]
    });
    service = TestBed.inject(PropertiesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all properties', () => {
    const mockProperties: Property[] = [
      { id: 1, address: 'Test Address 1', type: 'HOUSE', status: 'AVAILABLE' },
      { id: 2, address: 'Test Address 2', type: 'APARTMENT', status: 'RENTED' }
    ];

    service.list().subscribe(properties => {
      expect(properties).toEqual(mockProperties);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockProperties);
  });

  it('should get a property by id', () => {
    const mockProperty: Property = {
      id: 1,
      address: 'Test Address',
      type: 'HOUSE',
      status: 'AVAILABLE'
    };

    service.get(1).subscribe(property => {
      expect(property).toEqual(mockProperty);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockProperty);
  });

  it('should create a property', () => {
    const newProperty: Partial<Property> = {
      address: 'New Address',
      type: 'HOUSE',
      status: 'AVAILABLE'
    };

    const mockResponse: Property = {
      id: 1,
      address: 'New Address',
      type: 'HOUSE',
      status: 'AVAILABLE'
    };

    service.create(newProperty).subscribe(property => {
      expect(property).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newProperty);
    req.flush(mockResponse);
  });

  it('should update a property', () => {
    const propertyId = 1;
    const updateData: Partial<Property> = {
      address: 'Updated Address',
      status: 'RENTED'
    };

    const mockResponse: Property = {
      id: propertyId,
      address: 'Updated Address',
      type: 'HOUSE',
      status: 'RENTED'
    };

    service.update(propertyId, updateData).subscribe(property => {
      expect(property).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/${propertyId}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updateData);
    req.flush(mockResponse);
  });

  it('should delete a property', () => {
    const propertyId = 1;

    service.delete(propertyId).subscribe(response => {
      expect(response).toBeUndefined();
    });

    const req = httpMock.expectOne(`${apiUrl}/${propertyId}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});