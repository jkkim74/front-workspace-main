import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCntyIttQpopupComponent } from './com-cnty-itt-qpopup.component';

describe('ComCntyIttQpopupComponent', () => {
  let component: ComCntyIttQpopupComponent;
  let fixture: ComponentFixture<ComCntyIttQpopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCntyIttQpopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCntyIttQpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
