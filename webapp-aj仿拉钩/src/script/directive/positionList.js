/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').directive('appPositionList', ['cache', '$http', 'toast', function (cache, $http, toast) {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/positionList.html',
    scope: {
      data: '=',
      filterList: '=',
      filterObj: '=',
      isFavorite: '=',
      showState: '=',
      loading: '=',
      emptyText: '@',
      emptyActionText: '@',
      emptyAction: '&'
    },
    link: function ($scope) {
      $scope.name = cache.get('name') || '';
      $scope.select = function (item) {
        var nextState = !item.select;
        $http.post('data/favorite.json', {
          id: item.id,
          select: nextState
        }).then(function () {
          item.select = nextState;
          toast.show(item.select ? '已收藏该职位' : '已取消收藏');
        }, function () {
          toast.show('操作失败，请重试');
        });
      };
    }
  };
}]);
