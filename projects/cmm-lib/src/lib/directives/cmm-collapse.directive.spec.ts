import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { CmmCollapseDirective } from './cmm-collapse.directive';

@Component({
  template: `
  <div class="box">
    <div class="box-header" cmmCollapse>
      <h4 class="subtitle"><span>CmmCollapseDirective</span></h4>
    </div>
    <div class="box-body">
      
    </div>
  </div>`
})
class TestComponent { }

describe('CmmCollapseDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let des: DebugElement;

  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      declarations: [ CmmCollapseDirective, TestComponent ]
    })
    .createComponent(TestComponent);

    fixture.detectChanges(); // initial binding
    des = fixture.debugElement.query(By.directive(CmmCollapseDirective));
  });

  it('Directive should create an instance', () => {
    const directive = des.injector.get(CmmCollapseDirective);
    expect(directive).toBeTruthy();
  });
});
