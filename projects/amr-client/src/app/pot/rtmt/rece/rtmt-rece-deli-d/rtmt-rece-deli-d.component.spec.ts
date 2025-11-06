import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceDeliDComponent } from './rtmt-rece-deli-d.component';

describe('RtmtReceDeliDComponent', () => {
  let component: RtmtReceDeliDComponent;
  let fixture: ComponentFixture<RtmtReceDeliDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceDeliDComponent]
    });
    fixture = TestBed.createComponent(RtmtReceDeliDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
