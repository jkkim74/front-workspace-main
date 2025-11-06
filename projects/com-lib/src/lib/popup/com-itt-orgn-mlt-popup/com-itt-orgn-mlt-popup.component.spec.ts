import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComIttOrgnMltPopupComponent } from './com-itt-orgn-mlt-popup.component';

describe('ComIttOrgnMltPopupComponent', () => {
  let component: ComIttOrgnMltPopupComponent;
  let fixture: ComponentFixture<ComIttOrgnMltPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComIttOrgnMltPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComIttOrgnMltPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
