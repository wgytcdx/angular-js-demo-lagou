/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('meCtrl', ['cache', '$state', '$scope', 'toast', function (cache, $state, $scope, toast) {
  $scope.logoutSheet = {
    visible: false,
    list: [{
      id: 'confirm',
      name: '确认退出登录',
      danger: true
    }]
  };

  if (cache.get('name')) {
    $scope.name = cache.get('name');
    $scope.image = cache.get('image');
  }

  $scope.openLogoutConfirm = function () {
    $scope.logoutSheet.visible = true;
  };

  $scope.confirmLogout = function (id) {
    $scope.logoutSheet.visible = false;
    if (id === 'confirm') {
      cache.remove('id');
      cache.remove('name');
      cache.remove('image');
      toast.show('已退出登录');
      $state.go('main');
    }
  };
}]);
