/**
 * Created by liangweibang on 2017/2/13.
 */
'use strict';

angular.module('app').directive('appHead', ['cache', function (cache) {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/head.html',
    link: function ($scope) {
      $scope.name = cache.get('name') || '';
      $scope.image = cache.get('image') || 'image/head.png';
    }
  };
}]);
