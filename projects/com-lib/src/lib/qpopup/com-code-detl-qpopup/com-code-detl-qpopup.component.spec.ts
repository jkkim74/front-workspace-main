import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCodeDetlQpopupComponent } from './com-code-detl-qpopup.component';

describe('ComCodeDetlQpopupComponent', () => {
  let component: ComCodeDetlQpopupComponent;
  let fixture: ComponentFixture<ComCodeDetlQpopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCodeDetlQpopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCodeDetlQpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
