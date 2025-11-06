import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkMapPopupComponent } from './rtmt-rece-map-popup.component';


describe('RtmtWorkMapPopupComponent', () => {
  let component: RtmtWorkMapPopupComponent;
  let fixture: ComponentFixture<RtmtWorkMapPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkMapPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkMapPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
