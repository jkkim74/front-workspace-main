import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsInoToursComponent } from './ptmt-parts-ino-tours.component';

describe('PtmtPartsInoComponent', () => {
  let component: PtmtPartsInoToursComponent;
  let fixture: ComponentFixture<PtmtPartsInoToursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsInoToursComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsInoToursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
