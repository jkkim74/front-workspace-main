import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComPartsToursInPopupComponent } from './com-parts-tours-in-popup.component';


describe('ComPartsInPopupComponent', () => {
  let component: ComPartsToursInPopupComponent;
  let fixture: ComponentFixture<ComPartsToursInPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ComPartsToursInPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComPartsToursInPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
