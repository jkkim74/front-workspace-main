import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceDeliComponent } from './rtmt-rece-deli.component';

describe('RtmtReceDeliComponent', () => {
  let component: RtmtReceDeliComponent;
  let fixture: ComponentFixture<RtmtReceDeliComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceDeliComponent]
    });
    fixture = TestBed.createComponent(RtmtReceDeliComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
