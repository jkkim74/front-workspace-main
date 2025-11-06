import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComMchnGroupPopupComponent } from './com-mchn-group-popupcomponent';


describe('ComMchnGroupPopupComponent', () => {
  let component: ComMchnGroupPopupComponent;
  let fixture: ComponentFixture<ComMchnGroupPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ComMchnGroupPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComMchnGroupPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
