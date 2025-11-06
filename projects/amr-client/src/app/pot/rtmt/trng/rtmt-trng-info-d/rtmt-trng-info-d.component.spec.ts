import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtTrngInfoDComponent } from './rtmt-trng-info-d.component';

describe('RtmtTrngInfoDComponent', () => {
  let component: RtmtTrngInfoDComponent;
  let fixture: ComponentFixture<RtmtTrngInfoDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtTrngInfoDComponent]
    });
    fixture = TestBed.createComponent(RtmtTrngInfoDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
