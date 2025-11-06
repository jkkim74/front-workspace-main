import { ComponentFixture, TestBed } from '@angular/core/testing';

 import { StatPastMgrComponent } from './past-mgr.component';

describe('StatPastMgrComponent', () => {
  let component: StatPastMgrComponent;
  let fixture: ComponentFixture<StatPastMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StatPastMgrComponent]
    });
    fixture = TestBed.createComponent(StatPastMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
