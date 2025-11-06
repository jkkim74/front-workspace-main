import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SymtLogPopupComponent } from './symt-log-popup.component';


describe('RtmtReceMmPopupComponent', () => {
  let component: SymtLogPopupComponent;
  let fixture: ComponentFixture<SymtLogPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SymtLogPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SymtLogPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
