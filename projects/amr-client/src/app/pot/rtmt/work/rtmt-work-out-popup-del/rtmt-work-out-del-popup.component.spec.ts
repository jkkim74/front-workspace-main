import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtmtWorkOutDelPopupComponent } from './rtmt-work-out-del-popup.component';

describe('RtmtReceOutDelPopupComponent', () => {
  let component: RtmtWorkOutDelPopupComponent;
  let fixture: ComponentFixture<RtmtWorkOutDelPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkOutDelPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmtWorkOutDelPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
