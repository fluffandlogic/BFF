app.config(['$routeProvider',
  function($routeProvider) {
    $routeProvider.
      when('/', {
        templateUrl: 'home/home.html',
        controller: 'homeCtrl'
      }).
      when('/about', {
        templateUrl: 'about/about.html',
        controller: 'aboutCtrl'
      }).
      when('/contact', {
        templateUrl: 'contact/contact.html',
        controller: 'contactCtrl'
      }).
      otherwise({
        redirectTo: '/'
      });
  }]);