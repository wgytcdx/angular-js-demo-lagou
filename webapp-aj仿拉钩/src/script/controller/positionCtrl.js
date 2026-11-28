/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('positionCtrl', ['cache', '$scope', '$http', '$state', 'toast', function (cache, $scope, $http, $state, toast) {
  $scope.isLogin = !!cache.get('name');
  $scope.isPosted = false;
  $scope.submitting = false;
  $scope.message = $scope.isLogin ? '投个简历' : '去登录';

  $http.get('data/position.json', { params: { id: $state.params.id } }).then(function (res) {
    $scope.position = res.data;
    if ($scope.position && $scope.position.companyId) {
      $http.get('data/company.json', { params: { id: $scope.position.companyId } }).then(function (comRes) {
        $scope.company = comRes.data;
      });
    }
  }, function () {
    toast.show('职位详情加载失败');
  });

  if ($scope.isLogin) {
    $http.get('data/isHandled.json', { params: { id: $state.params.id } }).then(function (res) {
      if (res.data && res.data.state === 1) {
        $scope.isPosted = true;
        $scope.message = '已投递';
      }
    });
  }

  $scope.go = function () {
    if ($scope.isPosted || $scope.submitting) {
      return;
    }
    if ($scope.isLogin) {
      $scope.submitting = true;
      $scope.message = '投递中...';
      $http.get('data/handle.json', {
        params: {
          id: $scope.position ? $scope.position.id : $state.params.id
        }
      }).then(function () {
        $scope.isPosted = true;
        $scope.submitting = false;
        $scope.message = '已投递';
        toast.show('简历投递成功');
      }, function () {
        $scope.submitting = false;
        $scope.message = '投个简历';
        toast.show('投递失败，请稍后重试');
      });
    } else {
      $state.go('login');
    }
  };
}]);
