import { TestBed, inject } from '@angular/core/testing';
import { PotMyptManlService } from './pot-mypt-manl.service';


describe('PotMyptManlService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotMyptManlService]
    });
  });

  it('should be created', inject([PotMyptManlService], (service: PotMyptManlService) => {
    expect(service).toBeTruthy();
  }));
});

