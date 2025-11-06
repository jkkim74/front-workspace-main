import { TestBed, inject } from '@angular/core/testing';

import { PotRtmtCardService } from './pot-rtmt-card.service';

 describe('PotRtmtArService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotRtmtCardService]
     });
   });

   it('should be created', inject([PotRtmtCardService], (service: PotRtmtCardService) => {
     expect(service).toBeTruthy();
   }));
 });
