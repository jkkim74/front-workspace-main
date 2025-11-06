import { TestBed, inject } from '@angular/core/testing';

 import { PotMyptMkrService } from './pot-mypt-mkr.service';

 describe('PotMyptMkrService', () => {
   beforeEach(() => {
     TestBed.configureTestingModule({
       providers: [PotMyptMkrService]
     });
   });

   it('should be created', inject([PotMyptMkrService], (service: PotMyptMkrService) => {
     expect(service).toBeTruthy();
   }));
 });
