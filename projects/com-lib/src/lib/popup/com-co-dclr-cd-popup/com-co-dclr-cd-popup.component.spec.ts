import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoDclrCdPopupComponent } from './com-co-dclr-cd-popup.component';

describe('ComCoDclrCdPopupComponent', () => {
  let component: ComCoDclrCdPopupComponent;
  let fixture: ComponentFixture<ComCoDclrCdPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoDclrCdPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoDclrCdPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
