import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceOutPopupComponent } from './rtmt-rece-out-popup.component';


describe('RtmtReceOutPopupComponent', () => {
  let component: RtmtReceOutPopupComponent;
  let fixture: ComponentFixture<RtmtReceOutPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceOutPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceOutPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
