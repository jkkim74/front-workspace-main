import { TestBed, inject } from '@angular/core/testing';

 import { PotPrtmtBupaService } from './pot-prtmt-bupa.service';

 describe('PotPrtmtBupaService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotPrtmtBupaService]
     });
   });

   it('should be created', inject([PotPrtmtBupaService], (service: PotPrtmtBupaService) => {
     expect(service).toBeTruthy();
   }));
 });
