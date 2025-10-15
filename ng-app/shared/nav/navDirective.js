app.directive('globalNav', function() {

  var scope = {
    page : '@'
  };

  var link = function(scope, attr, element) {

  };

  var controller = function($scope) {

  };


  return {
    restrict: 'E',
    scope: scope,
    link: link,
    controller: controller,
    templateUrl: 'shared/nav/navPartial.html'
  }


});