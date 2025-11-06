import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ComPartsMasterPopupComponent } from '../com-parts-master-popup/com-parts-master-popup.component';


describe('ComPartsMasterPopupComponent', () => {
  let component: ComPartsMasterPopupComponent;
  let fixture: ComponentFixture<ComPartsMasterPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComPartsMasterPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComPartsMasterPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
