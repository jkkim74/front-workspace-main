import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceCancelPopupComponent } from './rtmt-rece-cancel-popup.component';


describe('RtmtReceCancelPopupComponent', () => {
  let component: RtmtReceCancelPopupComponent;
  let fixture: ComponentFixture<RtmtReceCancelPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceCancelPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceCancelPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
