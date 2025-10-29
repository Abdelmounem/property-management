import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of, throwError } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';
import { PropertiesEffects } from './properties.effects';
import { PropertiesService } from '../properties.service';
import { PropertiesActions } from './properties.actions';
import { Property } from '../../../shared/models/property.model';
import { Router } from '@angular/router';

describe('PropertiesEffects', () => {
  let effects: PropertiesEffects;
  let actions$: Observable<any>;
  let propertiesService: jasmine.SpyObj<PropertiesService>;
  let router: jasmine.SpyObj<Router>;
  let testScheduler: TestScheduler;

  beforeEach(() => {
    const serviceSpy = jasmine.createSpyObj('PropertiesService', ['list', 'get', 'create', 'update', 'delete']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        PropertiesEffects,
        provideMockActions(() => actions$),
        { provide: PropertiesService, useValue: serviceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });

    effects = TestBed.inject(PropertiesEffects);
    propertiesService = TestBed.inject(PropertiesService) as jasmine.SpyObj<PropertiesService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    testScheduler = new TestScheduler((actual, expected) => {
      expect(actual).toEqual(expected);
    });
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('loadProperties$', () => {
    it('should handle successful properties load', () => {
      const mockProperties: Property[] = [
        { id: 1, address: 'Test Address 1', type: 'HOUSE', status: 'AVAILABLE' }
      ];

      testScheduler.run(({ hot, cold, expectObservable }) => {
        actions$ = hot('-a', { a: PropertiesActions.loadProperties() });
        propertiesService.list.and.returnValue(cold('-b', { b: mockProperties }));

        expectObservable(effects.loadProperties$).toBe('--c', {
          c: PropertiesActions.loadPropertiesSuccess({ properties: mockProperties })
        });
      });
    });

    it('should handle properties load error', () => {
      const error = new Error('Test error');

      testScheduler.run(({ hot, cold, expectObservable }) => {
        actions$ = hot('-a', { a: PropertiesActions.loadProperties() });
        propertiesService.list.and.returnValue(cold('-#', {}, error));

        expectObservable(effects.loadProperties$).toBe('--c', {
          c: PropertiesActions.loadPropertiesFailure({ error })
        });
      });
    });
  });

  describe('createProperty$', () => {
    it('should handle successful property creation', () => {
      const newProperty: Partial<Property> = { address: 'New Address', type: 'HOUSE', status: 'AVAILABLE' };
      const createdProperty: Property = {
        id: 1,
        address: 'New Address',
        type: 'HOUSE',
        status: 'AVAILABLE'
      };

      testScheduler.run(({ hot, cold, expectObservable }) => {
        actions$ = hot('-a', { a: PropertiesActions.createProperty({ property: newProperty }) });
        propertiesService.create.and.returnValue(cold('-b', { b: createdProperty }));

        expectObservable(effects.createProperty$).toBe('--c', {
          c: PropertiesActions.createPropertySuccess({ property: createdProperty })
        });
      });
    });
  });

  describe('deleteProperty$', () => {
    it('should handle successful property deletion', () => {
      const propertyId = 1;

      testScheduler.run(({ hot, cold, expectObservable }) => {
        actions$ = hot('-a', { a: PropertiesActions.deleteProperty({ propertyId }) });
        propertiesService.delete.and.returnValue(cold('-b', { b: undefined }));

        expectObservable(effects.deleteProperty$).toBe('--c', {
          c: PropertiesActions.deletePropertySuccess({ propertyId })
        });
      });
    });
  });

  describe('navigation effects', () => {
    it('should navigate to properties list after successful creation', () => {
      const action = PropertiesActions.createPropertySuccess({ 
        property: { id: 1, address: 'Test', type: 'HOUSE', status: 'AVAILABLE' } 
      });
      
      actions$ = of(action);
      effects.navigateAfterCreate$.subscribe(() => {
        expect(router.navigate).toHaveBeenCalledWith(['/properties']);
      });
    });
  });
});