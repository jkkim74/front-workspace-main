import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SymtSmsMmPopupComponent } from './symt-sms-mm-popup.component';


describe('SymtSmsMmPopupComponent', () => {
  let component: SymtSmsMmPopupComponent;
  let fixture: ComponentFixture<SymtSmsMmPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SymtSmsMmPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SymtSmsMmPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
