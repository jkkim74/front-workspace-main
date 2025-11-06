import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMemberPopupComponent } from './pot-member-popup.component';

describe('PotMemberPopupComponent', () => {
  let component: PotMemberPopupComponent;
  let fixture: ComponentFixture<PotMemberPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMemberPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMemberPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
