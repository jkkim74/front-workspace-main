import { TestBed, inject } from '@angular/core/testing';

import { PotRtmtArService } from './pot-rtmt-ar.service';

 describe('PotRtmtArService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotRtmtArService]
     });
   });

   it('should be created', inject([PotRtmtArService], (service: PotRtmtArService) => {
     expect(service).toBeTruthy();
   }));
 });
