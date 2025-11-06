import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkInPopupComponent } from './rtmt-work-in-popup.component';


describe('RtmtWorkInPopupComponent', () => {
  let component: RtmtWorkInPopupComponent;
  let fixture: ComponentFixture<RtmtWorkInPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkInPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkInPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
