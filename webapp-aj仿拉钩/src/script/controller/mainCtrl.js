/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('mainCtrl', ['$scope', '$http', 'toast', function ($scope, $http, toast) {
  $scope.loading = true;
  $http.get('data/positionList.json').then(function (res) {
    $scope.list = res.data;
  }, function () {
    $scope.list = [];
    toast.show('职位列表加载失败，请稍后重试');
  }).finally(function () {
    $scope.loading = false;
  });
}]);
