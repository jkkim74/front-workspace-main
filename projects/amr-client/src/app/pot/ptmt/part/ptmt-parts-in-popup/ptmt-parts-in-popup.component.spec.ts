import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { PtmtPartsInPopupComponent } from './ptmt-parts-in-popup.component';


describe('PtmtPartsInPopupComponent', () => {
  let component: PtmtPartsInPopupComponent;
  let fixture: ComponentFixture<PtmtPartsInPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsInPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PtmtPartsInPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
