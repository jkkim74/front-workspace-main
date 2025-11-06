import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ApcPopupComponent } from './apc-popup.component';

describe('ApcPopupComponent', () => {
  let component: ApcPopupComponent;
  let fixture: ComponentFixture<ApcPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApcPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApcPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
