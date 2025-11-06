import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComPartsMasterToursPopupComponent } from './com-parts-master-tours-popup.component';


describe('ComPartsMasterPopupComponent', () => {
  let component: ComPartsMasterToursPopupComponent;
  let fixture: ComponentFixture<ComPartsMasterToursPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComPartsMasterToursPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComPartsMasterToursPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
