/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('registerCtrl', ['$interval', '$scope', '$http', '$state', 'toast', function ($interval, $scope, $http, $state, toast) {
  $scope.user = {};
  var interval = null;

  $scope.back = function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      $state.go('main');
    }
  };

  $scope.submit = function () {
    $http.post('data/regist.json', $scope.user).then(function () {
      toast.show('注册成功，请登录');
      $state.go('login');
    }, function () {
      toast.show('注册失败，请稍后重试');
    });
  };

  var count = 60;
  $scope.send = function () {
    if ($scope.time) {
      return;
    }
    var phone = ($scope.user && $scope.user.phone) ? String($scope.user.phone).trim() : '';
    if (!/^1\d{10}$/.test(phone)) {
      toast.show('请先输入正确的11位手机号');
      return;
    }
    $http.get('data/code.json').then(function (res) {
      if (1 === res.data.state) {
        toast.show('短信验证码已发送');
        count = 60;
        $scope.time = '60s';
        interval = $interval(function () {
          if (count <= 1) {
            $interval.cancel(interval);
            interval = null;
            $scope.time = '';
            return;
          }
          count--;
          $scope.time = count + 's';
        }, 1000);
      }
    }, function () {
      toast.show('验证码发送失败，请重试');
    });
  };

  $scope.$on('$destroy', function () {
    if (interval) {
      $interval.cancel(interval);
      interval = null;
    }
  });
}]);
