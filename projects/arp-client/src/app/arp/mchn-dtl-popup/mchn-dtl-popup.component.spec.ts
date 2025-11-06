import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MchnDtlPopupComponent} from './mchn-dtl-popup.component'

describe('MchnDtlPopupComponent', () => {
  let component: MchnDtlPopupComponent;
  let fixture: ComponentFixture<MchnDtlPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [MchnDtlPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MchnDtlPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
