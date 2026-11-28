/**
 * Created by liangweibang on 2017/2/15.
 */
angular.module('app').directive('appTab', [function () {
  return {
    restrict: 'A',
    replace: true,
    scope: {
      list: '=',
      tabClick: '&',
      defaultFirst: '@',
      hasDropdown: '@',
      activeMap: '='
    },
    templateUrl: 'view/template/tab.html',
    link: function ($scope) {
      $scope.$watch('list', function (newVal) {
        if ($scope.defaultFirst === 'true' && newVal && newVal.length && !$scope.selectId) {
          $scope.selectId = newVal[0].id;
        }
      });
      $scope.isTabActive = function (tab) {
        if ($scope.activeMap) {
          return !!$scope.activeMap[tab.id];
        }
        return $scope.selectId === tab.id;
      };
      $scope.click = function (tab) {
        $scope.selectId = tab.id;
        $scope.tabClick(tab);
      };
    }
  };
}]);
