import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkMmPopupComponent } from './rtmt-work-mm-popup.component';


describe('RtmtWorkMmPopupComponent', () => {
  let component: RtmtWorkMmPopupComponent;
  let fixture: ComponentFixture<RtmtWorkMmPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkMmPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkMmPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
