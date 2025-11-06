import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceDlvryDtPopupComponent } from './rtmt-rece-dlvryDt-popup.component';


describe('RtmtReceDlvryDtPopupComponent', () => {
  let component: RtmtReceDlvryDtPopupComponent;
  let fixture: ComponentFixture<RtmtReceDlvryDtPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceDlvryDtPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceDlvryDtPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
