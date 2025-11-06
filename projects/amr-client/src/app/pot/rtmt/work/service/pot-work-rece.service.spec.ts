import { TestBed, inject } from '@angular/core/testing';

 import { PotRtmtWorkService } from './pot-work-rece.service';

 describe('PotPrtmtBupaService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotRtmtWorkService]
     });
   });

   it('should be created', inject([PotRtmtWorkService], (service: PotRtmtWorkService) => {
     expect(service).toBeTruthy();
   }));
 });
