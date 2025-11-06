import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { PtmtPartsOutPopupToursComponent } from './ptmt-parts-out-popup-tours.component';


describe('PtmtPartsOutPopupToursComponent', () => {
  let component: PtmtPartsOutPopupToursComponent;
  let fixture: ComponentFixture<PtmtPartsOutPopupToursComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsOutPopupToursComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PtmtPartsOutPopupToursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
