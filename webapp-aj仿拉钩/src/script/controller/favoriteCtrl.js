/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('favoriteCtrl', ['$scope', '$http', '$state', 'toast', function ($scope, $http, $state, toast) {
  $scope.loading = true;
  $http.get('data/myFavorite.json').then(function (res) {
    $scope.list = res.data;
  }, function () {
    $scope.list = [];
    toast.show('收藏列表加载失败');
  }).finally(function () {
    $scope.loading = false;
  });

  $scope.goMain = function () {
    $state.go('main');
  };
}]);
