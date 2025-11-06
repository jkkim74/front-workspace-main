import { ComponentFixture, TestBed } from '@angular/core/testing';

 import { StatRereMgrComponent } from './rere-mgr.component';

describe('StatRereMgrComponent', () => {
  let component: StatRereMgrComponent;
  let fixture: ComponentFixture<StatRereMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StatRereMgrComponent]
    });
    fixture = TestBed.createComponent(StatRereMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
