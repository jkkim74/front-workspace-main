import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtReceInDelPopupComponent } from './rtmt-rece-in-del-popup.component';


describe('RtmtReceInDelPopupComponent', () => {
  let component: RtmtReceInDelPopupComponent;
  let fixture: ComponentFixture<RtmtReceInDelPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceInDelPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtReceInDelPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
