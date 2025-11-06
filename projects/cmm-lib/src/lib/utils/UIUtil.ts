// import * as JQuery from 'jquery';

declare var $: any;

/**
 * Window UI Utility
 *
 * Jeong SeungJin
 */
export class UIUtil{
  private static oldDate: number;
  /**
   * Window scroll to topposition
   *
   * @example
   * const topPosition:any = $('#btnNewMdfy').offset().top - 10; // top position
   * UIUtil.scrollTop('html, body', topPosition, 2000);
   *
   * @param selector A string containing a selector expression
   * @param topPosition
   * @param duration_easing A string or number determining how long the animation will run.
   *                        A string indicating which easing function to use for the transition.
   */
  // public static scrollTop(selector: JQuery.Selector, topPosition, duration_easing?: JQuery.Duration | string){
  public static scrollTop(selector: any, topPosition, duration_easing?: any){
    if(duration_easing){
      $( selector ).stop().animate({'scrollTop': topPosition}, duration_easing);
    }else{
      $( selector ).stop().animate({'scrollTop': topPosition}, 'fast');
    }
  }

  public static checkDoubleExcute(mSec: number): boolean{
    if(!this.oldDate){
      this.oldDate = +new Date();
      return true;
    }else{
      const calDate:number = +new Date() -this.oldDate;
      this.oldDate = +new Date();
      if(calDate > mSec){
        return true;
      }else{
        return false;
      }
    }
  }

  public static windowResize(): void{
    setTimeout(()=>{
      const mainSidebar = document.querySelector('.main-sidebar .sidebar') as HTMLElement;
      const contentWrapper = document.querySelector('.content-wrapper') as HTMLElement;
      window.dispatchEvent(new Event('resize'));
      setTimeout(()=>{
        if(mainSidebar.clientHeight > contentWrapper.clientHeight){
          contentWrapper.style.minHeight = mainSidebar.clientHeight+'px';
        }
      }, 100);
    });
  }

  /**
   * Dynamic CSS Library Load
   */
  public static loadStyle(styleName: string) {
    const head = document.getElementsByTagName('head')[0];
    let themeLink = document.getElementById('client-theme') as HTMLLinkElement;
    if(themeLink){
      themeLink.href = styleName;
    }else{
      const style = document.createElement('link');
      style.id = 'client-theme';
      style.rel = 'stylesheet';
      style.href = `${styleName}`;
      head.appendChild(style);
    }

    const body = document.getElementsByTagName('body')[0];
    if(styleName.includes('dark')){
      body.classList.add('dark-mode');
    }else{
      body.classList.remove('dark-mode');
    }
  }

  /**
   * root CSS property change
   */
  public static changeCssProperty(styleColor: string) {
    let rootCss = document.querySelector(':root') as HTMLElement;
    // let varCss = getComputedStyle(rootCss);
    // let headerCss = varCss.getPropertyValue('--main-header-background');
    if(styleColor === 'RED'){
      rootCss.style.setProperty('--main-header-background', '#b92d26');
      rootCss.style.setProperty('--main-sidebar-toggle', '#9d251f');
      rootCss.style.setProperty('--menu-tree1-active-background', '#b92d26');
      rootCss.style.setProperty('--menu-tree2-background', '#9d251f');
      rootCss.style.setProperty('--nav-tab', '#b92d26');
      rootCss.style.setProperty('--wijmo-selected', '#ff6a00');
      rootCss.style.setProperty('--wijmo-multi-selected', '#ad5a1f');
    }else if(styleColor === 'BLUE'){
      rootCss.style.setProperty('--main-header-background', '#018de7');
      rootCss.style.setProperty('--main-sidebar-toggle', '#006fb6');
      rootCss.style.setProperty('--menu-tree1-active-background', '#018de7');
      rootCss.style.setProperty('--menu-tree2-background', '#006fb6');
      rootCss.style.setProperty('--nav-tab', '#018de7');
      rootCss.style.setProperty('--wijmo-selected', '#018de7');
      rootCss.style.setProperty('--wijmo-multi-selected', '#023668');
    }else{
      rootCss.style.setProperty('--main-header-background', '#023668');
      rootCss.style.setProperty('--main-sidebar-toggle', '#012a52');
      rootCss.style.setProperty('--menu-tree1-active-background', '#023668');
      rootCss.style.setProperty('--menu-tree2-background', '#012a52');
      rootCss.style.setProperty('--nav-tab', '#018de7');
      rootCss.style.setProperty('--wijmo-selected', '#018de7');
      rootCss.style.setProperty('--wijmo-multi-selected', '#023668');
    }
    
  }

  /**
   * LeftSidebar Control
   */
  public static leftSidebar(openYn: boolean){
    const winWidth = $(window).width();
    const body = document.getElementsByTagName('body')[0];
    if(winWidth < 768){
      if(openYn){
        body.classList.add('sidebar-open');
      }else{
        body.classList.remove('sidebar-open');
      }
    }else{
      if(openYn){
        body.classList.remove('sidebar-collapse');
      }else{
        body.classList.add('sidebar-collapse');
      }
    }
  }

}
