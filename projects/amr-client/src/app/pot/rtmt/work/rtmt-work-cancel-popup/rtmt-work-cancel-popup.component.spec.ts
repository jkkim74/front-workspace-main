import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkCancelPopupComponent } from './rtmt-work-cancel-popup.component';


describe('RtmtReceCancelPopupComponent', () => {
  let component: RtmtWorkCancelPopupComponent;
  let fixture: ComponentFixture<RtmtWorkCancelPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkCancelPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkCancelPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
