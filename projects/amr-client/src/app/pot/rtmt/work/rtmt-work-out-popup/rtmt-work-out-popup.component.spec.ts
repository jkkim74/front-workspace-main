import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkOutPopupComponent } from './rtmt-work-out-popup.component';


describe('RtmtWorkOutPopupComponent', () => {
  let component: RtmtWorkOutPopupComponent;
  let fixture: ComponentFixture<RtmtWorkOutPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkOutPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkOutPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
