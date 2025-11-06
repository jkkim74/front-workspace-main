import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { PtmtPartsOutPopupComponent } from './ptmt-parts-out-popup.component';


describe('PtmtPartsOutPopupComponent', () => {
  let component: PtmtPartsOutPopupComponent;
  let fixture: ComponentFixture<PtmtPartsOutPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsOutPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PtmtPartsOutPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
