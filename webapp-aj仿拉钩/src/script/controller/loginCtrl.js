/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('loginCtrl', ['cache', '$scope', '$http', '$state', 'toast', function (cache, $scope, $http, $state, toast) {
  $scope.user = {};

  $scope.back = function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      $state.go('main');
    }
  };

  $scope.submit = function () {
    $http.post('data/login.json', $scope.user).then(function (res) {
      cache.put('id', res.data.id);
      cache.put('name', res.data.name);
      cache.put('image', res.data.image);
      toast.show('登录成功');
      $state.go('main');
    }, function () {
      toast.show('登录失败，请稍后重试');
    });
  };
}]);
