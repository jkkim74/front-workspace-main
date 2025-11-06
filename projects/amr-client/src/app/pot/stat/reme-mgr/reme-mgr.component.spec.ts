import { ComponentFixture, TestBed } from '@angular/core/testing';

 import { RemeMgrComponent } from './reme-mgr.component';

describe('StatTestMgrService', () => {
  let component: RemeMgrComponent;
  let fixture: ComponentFixture<RemeMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RemeMgrComponent]
    });
    fixture = TestBed.createComponent(RemeMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
