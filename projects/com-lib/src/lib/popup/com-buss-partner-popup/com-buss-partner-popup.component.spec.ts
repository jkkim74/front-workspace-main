import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComBussPartnerPopupComponent } from './com-buss-partner-popup.component';


describe('ComBussPartnerPopupComponent', () => {
  let component: ComBussPartnerPopupComponent;
  let fixture: ComponentFixture<ComBussPartnerPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComBussPartnerPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComBussPartnerPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
