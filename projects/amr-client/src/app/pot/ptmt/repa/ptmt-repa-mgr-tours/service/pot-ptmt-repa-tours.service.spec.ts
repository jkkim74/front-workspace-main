import { TestBed, inject } from '@angular/core/testing';

 import { PotPtmtRepaToursService } from './pot-ptmt-repa-tours.service';

describe('PotPtmtRepaService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotPtmtRepaToursService]
     });
   });

   it('should be created', inject([PotPtmtRepaToursService], (service: PotPtmtRepaToursService) => {
     expect(service).toBeTruthy();
   }));
 });
