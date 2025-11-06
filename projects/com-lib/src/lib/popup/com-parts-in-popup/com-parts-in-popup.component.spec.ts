import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComPartsInPopupComponent } from './com-parts-in-popup.component';


describe('ComPartsInPopupComponent', () => {
  let component: ComPartsInPopupComponent;
  let fixture: ComponentFixture<ComPartsInPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ComPartsInPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComPartsInPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
