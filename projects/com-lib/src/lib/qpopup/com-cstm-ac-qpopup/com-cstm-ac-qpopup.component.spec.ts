import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCstmAcQpopupComponent } from './com-cstm-ac-qpopup.component';

describe('ComCstmAcQpopupComponent', () => {
  let component: ComCstmAcQpopupComponent;
  let fixture: ComponentFixture<ComCstmAcQpopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCstmAcQpopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCstmAcQpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
