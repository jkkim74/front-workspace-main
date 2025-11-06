import { Directive, ElementRef, OnInit, DoCheck } from '@angular/core';
import { NgControl } from '@angular/forms';
import { StringUtil } from '../utils/StringUtil';
import { ObjectUtil } from '../utils/ObjectUtil';
import isArray from 'lodash/isArray';
import isString from 'lodash/isString';
import { ArrayUtil } from '../utils/ArrayUtil';

@Directive({
  selector: '[cmmValid]'
})
export class CmmValidDirective implements OnInit {

  private oldValue:any;

  constructor(
    private elementRef: ElementRef,
    private model: NgControl
  ) { }

  ngOnInit(): void {
    this.model.valueChanges!.subscribe(e=>{
      if(!this.model.control){
        return;
      }
      const control = this.model.control;
      if(!ObjectUtil.hasValue(control.value)){
        return;
      }else if(isArray(control.value)){
        if(ArrayUtil.isEmpty(control.value)){
          this.elementRef.nativeElement.classList.remove('has-error');
          return;
        }
      }else if(isString(control.value)){
        if(StringUtil.isBlank(control.value)){
          this.elementRef.nativeElement.classList.remove('has-error');
          return;
        }
      }

      this.oldValue = control.value;
      // control.markAsTouched();
      // control.updateValueAndValidity();
      // console.log(`=cmmValid= control.value=${control.value}`);
      if(this.model.control.invalid){
        for (const key in control.errors) {
          if (! control.errors.hasOwnProperty(key)) {
            continue;
          }
        }
        this.elementRef.nativeElement.classList.add('has-error');
      }else{
        this.elementRef.nativeElement.classList.remove('has-error');
      }
    });
  }

}
