/**
 * Global lightweight toast notification service and directive.
 */
'use strict';

angular.module('app').service('toast', ['$rootScope', '$timeout', function ($rootScope, $timeout) {
  var timer = null;
  this.show = function (message, duration) {
    if (timer) {
      $timeout.cancel(timer);
    }
    $rootScope.toastMessage = message;
    timer = $timeout(function () {
      $rootScope.toastMessage = '';
      timer = null;
    }, duration || 1800);
  };
}]).directive('appToast', [function () {
  return {
    restrict: 'A',
    replace: true,
    template: '<div class="app-toast" ng-show="toastMessage" ng-bind="toastMessage"></div>'
  };
}]);
