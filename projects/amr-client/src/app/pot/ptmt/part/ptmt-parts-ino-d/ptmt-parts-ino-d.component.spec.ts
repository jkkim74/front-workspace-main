import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsInoDComponent } from './ptmt-parts-ino-d.component';

describe('PtmtPartsInoDComponent', () => {
  let component: PtmtPartsInoDComponent;
  let fixture: ComponentFixture<PtmtPartsInoDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsInoDComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsInoDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
