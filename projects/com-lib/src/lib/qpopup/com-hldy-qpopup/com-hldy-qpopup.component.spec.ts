import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComHldyQpopupComponent } from './com-hldy-qpopup.component';

describe('ComHldyQpopupComponent', () => {
  let component: ComHldyQpopupComponent;
  let fixture: ComponentFixture<ComHldyQpopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComHldyQpopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComHldyQpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
