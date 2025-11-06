import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkPayPopupComponent } from './rtmt-work-pay-popup.component';


describe('RtmtWorkPayPopupComponent', () => {
  let component: RtmtWorkPayPopupComponent;
  let fixture: ComponentFixture<RtmtWorkPayPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkPayPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkPayPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
