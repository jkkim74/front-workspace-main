import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComMkrPopupComponent } from './com-mkr-popup.component';


describe('ComMkrPopupComponent', () => {
  let component: ComMkrPopupComponent;
  let fixture: ComponentFixture<ComMkrPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ComMkrPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComMkrPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
