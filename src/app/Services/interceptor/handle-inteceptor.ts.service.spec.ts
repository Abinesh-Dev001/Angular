import { TestBed } from '@angular/core/testing';

import { HandleInteceptorTsService } from './handle-inteceptor.ts.service';

describe('HandleInteceptorTsService', () => {
  let service: HandleInteceptorTsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HandleInteceptorTsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
