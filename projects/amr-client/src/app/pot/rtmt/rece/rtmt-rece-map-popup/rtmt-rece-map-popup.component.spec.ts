import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceMapPopupComponent } from './rtmt-rece-map-popup.component';


describe('RtmtReceMapPopupComponent', () => {
  let component: RtmtReceMapPopupComponent;
  let fixture: ComponentFixture<RtmtReceMapPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceMapPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceMapPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
