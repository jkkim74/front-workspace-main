import { TestBed, inject } from '@angular/core/testing';

import { PotSymtLogService } from './pot-symt-log.service';

 describe('PotSymtLogService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotSymtLogService]
     });
   });

   it('should be created', inject([PotSymtLogService], (service: PotSymtLogService) => {
     expect(service).toBeTruthy();
   }));
 });
