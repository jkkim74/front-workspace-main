import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { CmmCompareDirective } from './cmm-compare.directive';

@Component({
  template: `
  <div class="row no-margin">
    <div class="form-group form-group-sm">
      <div class="col-sm-2 control-label2 label2_tit form-before">
        <label>Code ID</label>
      </div>
      <div class="col-sm-4 input-group txt-one">
        <span>bfCmmCodeVo.comnCd</span>
      </div>
      <div class="col-sm-2 control-label2 label2_tit">
        <label>Code ID</label>
      </div>
      <div class="col-sm-4 input-group" cmmCompare>
        <span>detlVo.comnCd</span>
      </div>
    </div>
  </div>`
})
class TestComponent { }

describe('CmmCompareDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let des;

  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      declarations: [ CmmCompareDirective, TestComponent ]
    })
    .createComponent(TestComponent);

    fixture.detectChanges(); // initial binding

    // all elements with an attached HighlightDirective
    des = fixture.debugElement.query(By.directive(CmmCompareDirective));
  });

  it('should create an instance', () => {
    // const directive = new CmmCompareDirective();
    const directive = des.injector.get(CmmCompareDirective);
    expect(directive).toBeTruthy();
  });
});
