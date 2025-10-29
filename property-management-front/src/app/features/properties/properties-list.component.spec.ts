import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PropertiesListComponent } from './properties-list.component';
import { PropertiesActions } from './state/properties.actions';
import * as PropertiesSelectors from './state/properties.selectors';

describe('PropertiesListComponent', () => {
  let component: PropertiesListComponent;
  let fixture: ComponentFixture<PropertiesListComponent>;
  let store: MockStore;
  const initialState = {
    properties: {
      ids: [],
      entities: {},
      selectedPropertyId: null,
      loading: false,
      error: null
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        BrowserAnimationsModule,
        MatTableModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        PropertiesListComponent
      ],
      providers: [
        provideMockStore({ initialState })
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(PropertiesListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadProperties action on init', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    fixture.detectChanges();
    expect(dispatchSpy).toHaveBeenCalledWith(PropertiesActions.loadProperties());
  });

  it('should show loading spinner when loading', () => {
    store.overrideSelector(PropertiesSelectors.selectLoading, true);
    fixture.detectChanges();
    const spinner = fixture.nativeElement.querySelector('mat-spinner');
    expect(spinner).toBeTruthy();
  });

  it('should show properties in table when loaded', () => {
    const mockProperties = [
      { id: 1, address: 'Test Address 1', type: 'HOUSE', status: 'AVAILABLE' },
      { id: 2, address: 'Test Address 2', type: 'APARTMENT', status: 'RENTED' }
    ];
    store.overrideSelector(PropertiesSelectors.selectAllProperties, mockProperties);
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('tr.mat-row');
    expect(rows.length).toBe(2);
  });

  it('should show error message when there is an error', () => {
    const errorMessage = 'Test error';
    store.overrideSelector(PropertiesSelectors.selectError, errorMessage);
    fixture.detectChanges();
    const error = fixture.nativeElement.querySelector('.error-message');
    expect(error.textContent).toContain(errorMessage);
  });
});