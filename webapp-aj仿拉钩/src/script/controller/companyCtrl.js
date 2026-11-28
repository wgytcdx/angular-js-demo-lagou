/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').controller('companyCtrl', ['$scope', '$state', '$http', 'toast', function ($scope, $state, $http, toast) {
  $http.get('data/company.json', { params: { id: $state.params.id } }).then(function (res) {
    $scope.company = res.data;
  }, function () {
    toast.show('公司信息加载失败');
  });
}]);
