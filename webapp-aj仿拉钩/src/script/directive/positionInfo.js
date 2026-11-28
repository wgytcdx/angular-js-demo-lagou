/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').directive('appPositionInfo', ['$http', 'toast', function ($http, toast) {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/positionInfo.html',
    scope: {
      isActive: '=',
      isLogin: '=',
      pos: '='
    },
    link: function ($scope) {
      $scope.$watch('pos', function (newVal) {
        if (newVal) {
          $scope.pos.select = $scope.pos.select || false;
        }
      });
      $scope.favorite = function () {
        if (!$scope.pos) {
          return;
        }
        $http.post('data/favorite.json', {
          id: $scope.pos.id,
          select: !$scope.pos.select
        }).then(function () {
          $scope.pos.select = !$scope.pos.select;
          toast.show($scope.pos.select ? '已收藏该职位' : '已取消收藏');
        }, function () {
          toast.show('操作失败，请重试');
        });
      };
    }
  };
}]);
