import { TestBed, inject } from '@angular/core/testing';

import { PotSymtSmsService } from './pot-symt-sms.service';

 describe('PotSymtSmsService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotSymtSmsService]
     });
   });

   it('should be created', inject([PotSymtSmsService], (service: PotSymtSmsService) => {
     expect(service).toBeTruthy();
   }));
 });
