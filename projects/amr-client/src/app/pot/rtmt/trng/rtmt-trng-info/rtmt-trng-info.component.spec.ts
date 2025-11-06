import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtTrngInfoComponent } from './rtmt-trng-info.component';

describe('RtmtTrngInfoComponent', () => {
  let component: RtmtTrngInfoComponent;
  let fixture: ComponentFixture<RtmtTrngInfoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtTrngInfoComponent]
    });
    fixture = TestBed.createComponent(RtmtTrngInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
