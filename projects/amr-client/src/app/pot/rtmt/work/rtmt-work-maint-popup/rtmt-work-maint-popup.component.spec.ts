import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkMaintPopupComponent } from './rtmt-work-maint-popup.component';


describe('RtmtWorkMaintPopupComponent', () => {
  let component: RtmtWorkMaintPopupComponent;
  let fixture: ComponentFixture<RtmtWorkMaintPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkMaintPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkMaintPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
