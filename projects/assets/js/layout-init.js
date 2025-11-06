// $.widget.bridge('uibutton', $.ui.button);

//receive calls from typescript code to update the layouts
var BaseLayout = (function() {
  return {
    init: function() {
      $(function(){
        $.BaseLayout.layout.activate();
        $.BaseLayout.layout.fix();
        $.BaseLayout.layout.fixSidebar();
      });
    }
  }
})(BaseLayout||{});

