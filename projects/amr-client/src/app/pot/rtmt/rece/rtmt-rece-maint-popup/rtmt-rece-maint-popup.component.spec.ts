import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceMaintPopupComponent } from './rtmt-rece-maint-popup.component';


describe('RtmtReceMaintPopupComponent', () => {
  let component: RtmtReceMaintPopupComponent;
  let fixture: ComponentFixture<RtmtReceMaintPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceMaintPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceMaintPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
