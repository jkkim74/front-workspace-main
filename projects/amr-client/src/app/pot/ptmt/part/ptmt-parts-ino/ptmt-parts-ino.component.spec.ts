import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsInoComponent } from './ptmt-parts-ino.component';

describe('PtmtPartsInoComponent', () => {
  let component: PtmtPartsInoComponent;
  let fixture: ComponentFixture<PtmtPartsInoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsInoComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsInoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
