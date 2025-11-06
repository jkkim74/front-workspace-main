import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { PotMchnMasterPopupComponent } from './pot-mchn-master-popup.component';


describe('PotMchnMasterPopupComponent', () => {
  let component: PotMchnMasterPopupComponent;
  let fixture: ComponentFixture<PotMchnMasterPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PotMchnMasterPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMchnMasterPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
