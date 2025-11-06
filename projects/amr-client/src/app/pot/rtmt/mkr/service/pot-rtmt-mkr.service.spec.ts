import { TestBed, inject } from '@angular/core/testing';

 import { PotRtmtMkrService } from './pot-rtmt-mkr.service';

 describe('PotRtmtMkrService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotRtmtMkrService]
     });
   });

   it('should be created', inject([PotRtmtMkrService], (service: PotRtmtMkrService) => {
     expect(service).toBeTruthy();
   }));
 });
