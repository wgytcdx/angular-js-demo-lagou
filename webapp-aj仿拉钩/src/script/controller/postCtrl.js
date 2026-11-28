/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('postCtrl', ['$scope', '$http', 'toast', function ($scope, $http, toast) {
  $scope.loading = true;
  $scope.tabList = [{
    id: 'all',
    name: '全部'
  }, {
    id: 'pass',
    name: '面试邀请'
  }, {
    id: 'fail',
    name: '不合适'
  }];
  $http.get('data/myPost.json').then(function (res) {
    $scope.positionList = res.data;
  }, function () {
    $scope.positionList = [];
    toast.show('投递记录加载失败');
  }).finally(function () {
    $scope.loading = false;
  });
  $scope.filterObj = {};
  $scope.tClick = function (id) {
    switch (id) {
      case 'all':
        delete $scope.filterObj.state;
        break;
      case 'pass':
        $scope.filterObj.state = '1';
        break;
      case 'fail':
        $scope.filterObj.state = '-1';
        break;
    }
  };
}]);
