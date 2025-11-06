import { TestBed, inject } from '@angular/core/testing';

 import { PotPtmtMchnService } from './pot-ptmt-mchn.service';

 describe('PotPtmtMchnService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotPtmtMchnService]
     });
   });

   it('should be created', inject([PotPtmtMchnService], (service: PotPtmtMchnService) => {
     expect(service).toBeTruthy();
   }));
 });
