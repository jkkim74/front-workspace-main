import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComMchnMasterPopupComponent } from './com-mchn-master-popup.component';


describe('ComMchnMasterPopupComponent', () => {
  let component: ComMchnMasterPopupComponent;
  let fixture: ComponentFixture<ComMchnMasterPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ComMchnMasterPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComMchnMasterPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
