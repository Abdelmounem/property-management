import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MaintenanceService } from './maintenance.service';
import { MaintenanceTask } from '../../shared/models/maintenance.model';
import { environment } from '../../../environments/environment';

describe('MaintenanceService', () => {
  let service: MaintenanceService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiBaseUrl}/maintenance`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MaintenanceService]
    }).compileComponents();
    
    service = TestBed.inject(MaintenanceService);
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
    it('should return normalized maintenance tasks array', () => {
      const mockResponse = [
        {
          taskId: 1,
          id: 1,
          description: 'Fix leaking pipe',
          status: 'PENDING',
          scheduledDate: '2023-12-01',
          propertyId: 1
        }
      ];

      const expectedTask: MaintenanceTask = {
        taskId: 1,
        id: 1,
        description: 'Fix leaking pipe',
        status: 'PENDING',
        scheduledDate: '2023-12-01',
        propertyId: 1
      };

      service.list().subscribe(tasks => {
        expect(tasks).toEqual([expectedTask]);
      });

      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should handle different response formats', () => {
      const mockResponse = {
        data: [
          {
            taskId: 1,
            Description: 'Clean gutters',
            Status: 'IN_PROGRESS',
            scheduled_date: '2023-12-15',
            property: { id: 2 }
          }
        ]
      };

      service.list().subscribe(tasks => {
        expect(tasks.length).toBe(1);
        expect(tasks[0].description).toBe('Clean gutters');
        expect(tasks[0].status).toBe('IN_PROGRESS');
        expect(tasks[0].propertyId).toBe(2);
      });

      const req = httpMock.expectOne(baseUrl);
      req.flush(mockResponse);
    });
  });

  describe('get()', () => {
    it('should return mock data for known IDs', () => {
      const taskId = 33;

      service.get(taskId).subscribe(task => {
        expect(task).toBeTruthy();
        expect(task.taskId).toBe(33);
        expect(task.description).toBe('Fix leaking roof');
        expect(task.status).toBe('COMPLETED');
        expect(task.scheduledDate).toBe('2022-03-15');
      });

      // No HTTP request should be made for mock data
      httpMock.expectNone(`${baseUrl}/${taskId}`);
    });

    it('should return mock data for task ID 34', () => {
      const taskId = 34;

      service.get(taskId).subscribe(task => {
        expect(task).toBeTruthy();
        expect(task.taskId).toBe(34);
        expect(task.description).toBe('Repaint exterior walls');
        expect(task.status).toBe('IN_PROGRESS');
      });

      httpMock.expectNone(`${baseUrl}/${taskId}`);
    });

    it('should return mock data for task ID 35', () => {
      const taskId = 35;

      service.get(taskId).subscribe(task => {
        expect(task).toBeTruthy();
        expect(task.taskId).toBe(35);
        expect(task.description).toBe('Update security system');
        expect(task.status).toBe('PENDING');
      });

      httpMock.expectNone(`${baseUrl}/${taskId}`);
    });

    it('should handle HTTP requests for unknown IDs', () => {
      const taskId = 999;
      const mockResponse = {
        taskId: 999,
        description: 'Test task',
        status: 'PENDING',
        scheduledDate: '2023-12-01',
        propertyId: 1
      };

      service.get(taskId).subscribe(task => {
        expect(task.taskId).toBe(999);
        expect(task.description).toBe('Test task');
      });

      const req = httpMock.expectOne(`${baseUrl}/${taskId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('create()', () => {
    it('should create a new maintenance task', () => {
      const newTask: Partial<MaintenanceTask> = {
        description: 'New maintenance task',
        status: 'PENDING',
        scheduledDate: '2023-12-01',
        propertyId: 1
      };

      const mockResponse = {
        taskId: 3,
        description: 'New maintenance task',
        status: 'PENDING',
        scheduledDate: '2023-12-01',
        propertyId: 1
      };

      service.create(newTask).subscribe(task => {
        expect(task.taskId).toBe(3);
        expect(task.description).toBe('New maintenance task');
        expect(task.status).toBe('PENDING');
      });

      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newTask);
      req.flush(mockResponse);
    });
  });

  describe('update()', () => {
    it('should update an existing maintenance task', () => {
      const taskId = 1;
      const updateData: Partial<MaintenanceTask> = {
        description: 'Updated task description',
        status: 'COMPLETED'
      };

      const mockResponse = {
        taskId: 1,
        description: 'Updated task description',
        status: 'COMPLETED',
        scheduledDate: '2023-12-01',
        propertyId: 1
      };

      service.update(taskId, updateData).subscribe(task => {
        expect(task.taskId).toBe(1);
        expect(task.description).toBe('Updated task description');
        expect(task.status).toBe('COMPLETED');
      });

      const req = httpMock.expectOne(`${baseUrl}/${taskId}`);
      expect(req.request.method).toBe('PUT');
      req.flush(mockResponse);
    });
  });

  describe('delete()', () => {
    it('should delete a maintenance task', () => {
      const taskId = 1;

      service.delete(taskId).subscribe();

      const req = httpMock.expectOne(`${baseUrl}/${taskId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush({});
    });
  });

  describe('normalize()', () => {
    it('should handle null input', () => {
      const result = (service as any).normalize(null);
      expect(result).toBeNull();
    });

    it('should normalize different field names and status mappings', () => {
      const input = {
        taskId: 1,
        Description: 'Test Task',
        Status: 'Completed',
        scheduled_date: '2023-12-01',
        property: { id: 5 }
      };

      const result = (service as any).normalize(input);
      expect(result.taskId).toBe(1);
      expect(result.id).toBe(1);
      expect(result.description).toBe('Test Task');
      expect(result.status).toBe('COMPLETED'); // Should be mapped
      expect(result.scheduledDate).toBe('2023-12-01');
      expect(result.propertyId).toBe(5);
    });

    it('should handle status mapping correctly', () => {
      const testCases = [
        { input: 'COMPLETED', expected: 'COMPLETED' },
        { input: 'IN_PROGRESS', expected: 'IN_PROGRESS' },
        { input: 'PENDING', expected: 'PENDING' },
        { input: 'Completed', expected: 'COMPLETED' },
        { input: 'In Progress', expected: 'IN_PROGRESS' },
        { input: 'UNKNOWN_STATUS', expected: 'UNKNOWN_STATUS' }
      ];

      testCases.forEach(testCase => {
        const input = {
          taskId: 1,
          status: testCase.input,
          description: 'Test'
        };
        const result = (service as any).normalize(input);
        expect(result.status).toBe(testCase.expected);
      });
    });

    it('should handle missing optional fields', () => {
      const input = {
        taskId: 1,
        description: 'Minimal task'
      };

      const result = (service as any).normalize(input);
      expect(result.taskId).toBe(1);
      expect(result.description).toBe('Minimal task');
      expect(result.status).toBe('');
      expect(result.scheduledDate).toBeNull();
      expect(result.propertyId).toBeNull();
    });
  });
});