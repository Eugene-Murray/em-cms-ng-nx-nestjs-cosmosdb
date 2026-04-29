import { TestBed } from '@angular/core/testing';

import { GridsterDashboardService } from './gridster-dashboard.service';

describe('GridsterDashboardService', () => {
  let service: GridsterDashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GridsterDashboardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
