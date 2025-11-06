import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComUserPopupComponent } from './com-user-popup.component';

describe('ComUserPopupComponent', () => {
  let component: ComUserPopupComponent;
  let fixture: ComponentFixture<ComUserPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComUserPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComUserPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
