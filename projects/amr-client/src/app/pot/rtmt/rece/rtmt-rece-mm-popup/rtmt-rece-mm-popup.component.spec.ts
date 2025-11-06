import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceMmPopupComponent } from './rtmt-rece-mm-popup.component';


describe('RtmtReceMmPopupComponent', () => {
  let component: RtmtReceMmPopupComponent;
  let fixture: ComponentFixture<RtmtReceMmPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceMmPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceMmPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
