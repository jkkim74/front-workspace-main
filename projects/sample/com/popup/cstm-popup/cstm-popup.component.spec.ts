import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmPopupComponent } from './cstm-popup.component';

describe('CstmPopupComponent', () => {
  let component: CstmPopupComponent;
  let fixture: ComponentFixture<CstmPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CstmPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
