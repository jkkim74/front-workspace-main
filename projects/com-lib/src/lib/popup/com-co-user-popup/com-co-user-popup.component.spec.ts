import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoUserPopupComponent } from './com-co-user-popup.component';

describe('ComCoUserPopupComponent', () => {
  let component: ComCoUserPopupComponent;
  let fixture: ComponentFixture<ComCoUserPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoUserPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoUserPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
