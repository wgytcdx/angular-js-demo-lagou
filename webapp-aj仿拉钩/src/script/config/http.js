/**
 * Created by liangweibang on 2017/2/15.
 */
'use strict';
angular.module('app').config(['$provide', function ($provider) {
  $provider.decorator('$http', ['$delegate', '$q', function ($delegate, $q) {
    $delegate.post = function (url, data, config) {
      var def = $q.defer();
      $delegate.get(url).then(function (res) {
        def.resolve(res);
      }, function (err) {
        def.reject(err);
      });
      return def.promise;
    };
    return $delegate;
  }]);
}]);
