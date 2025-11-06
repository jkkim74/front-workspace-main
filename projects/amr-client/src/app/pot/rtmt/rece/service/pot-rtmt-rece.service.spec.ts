import { TestBed, inject } from '@angular/core/testing';

 import { PotRtmtReceService } from './pot-rtmt-rece.service';

 describe('PotPrtmtBupaService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotRtmtReceService]
     });
   });

   it('should be created', inject([PotRtmtReceService], (service: PotRtmtReceService) => {
     expect(service).toBeTruthy();
   }));
 });
