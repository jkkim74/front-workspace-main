import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceOutDelPopupComponent } from './rtmt-rece-out-del-popup.component';


describe('RtmtReceOutDelPopupComponent', () => {
  let component: RtmtReceOutDelPopupComponent;
  let fixture: ComponentFixture<RtmtReceOutDelPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceOutDelPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceOutDelPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
