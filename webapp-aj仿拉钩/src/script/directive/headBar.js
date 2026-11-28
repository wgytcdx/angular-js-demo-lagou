/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').directive('appHeadBar', ['$state', function ($state) {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/headBar.html',
    scope: {
      text: '@'
    },
    link: function ($scope) {
      $scope.back = function () {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          $state.go('main');
        }
      };
    }
  };
}]);
