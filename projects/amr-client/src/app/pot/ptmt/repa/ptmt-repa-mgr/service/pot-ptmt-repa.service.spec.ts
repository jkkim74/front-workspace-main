import { TestBed, inject } from '@angular/core/testing';

 import { PotPtmtRepaService } from './pot-ptmt-repa.service';

describe('PotPtmtRepaService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotPtmtRepaService]
     });
   });

   it('should be created', inject([PotPtmtRepaService], (service: PotPtmtRepaService) => {
     expect(service).toBeTruthy();
   }));
 });
