import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtRecePayPopupComponent } from './rtmt-rece-pay-popup.component';


describe('RtmtRecePayPopupComponent', () => {
  let component: RtmtRecePayPopupComponent;
  let fixture: ComponentFixture<RtmtRecePayPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtRecePayPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtRecePayPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
