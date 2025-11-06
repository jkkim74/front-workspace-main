import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceInPopupComponent } from './rtmt-rece-in-popup.component';


describe('RtmtReceInPopupComponent', () => {
  let component: RtmtReceInPopupComponent;
  let fixture: ComponentFixture<RtmtReceInPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceInPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceInPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
