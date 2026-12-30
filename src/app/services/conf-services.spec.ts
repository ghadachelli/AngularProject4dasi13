import { TestBed } from '@angular/core/testing';

import { ConfServices } from './conf-services';

describe('ConfServices', () => {
  let service: ConfServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConfServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
