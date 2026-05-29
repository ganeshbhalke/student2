import { TestBed } from '@angular/core/testing';

import { UidServiceService } from './uid-service.service';

describe('UidServiceService', () => {
  let service: UidServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UidServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
