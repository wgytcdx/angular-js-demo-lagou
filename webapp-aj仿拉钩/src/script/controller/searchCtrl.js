/**
 * Created by liangweibang on 2017/2/15.
 */
angular.module('app').controller('searchCtrl', ['dict', '$scope', '$http', 'toast', function (dict, $scope, $http, toast) {
  $scope.name = '';
  $scope.loading = true;
  $scope.sheet = {};
  $scope.filterObj = {};
  $scope.activeTabMap = {};

  var allPositions = [];
  var defaultTabNames = {
    city: '城市',
    salary: '薪资',
    scale: '公司规模'
  };
  var sheetTitles = {
    city: '选择城市',
    salary: '选择薪资',
    scale: '选择公司规模'
  };

  $scope.tabList = [{
    id: 'city',
    name: '城市'
  }, {
    id: 'salary',
    name: '薪资'
  }, {
    id: 'scale',
    name: '公司规模'
  }];

  function applyKeywordFilter() {
    var keyword = ($scope.name || '').trim().toLowerCase();
    if (!keyword) {
      $scope.positionList = allPositions.slice();
      return;
    }
    $scope.positionList = allPositions.filter(function (item) {
      var haystack = [
        item.job || '',
        item.companyName || '',
        item.cityName || '',
        item.industryName || ''
      ].join(' ').toLowerCase();
      return haystack.indexOf(keyword) !== -1;
    });
  }

  $scope.search = function () {
    applyKeywordFilter();
  };

  $scope.resetSearch = function () {
    $scope.name = '';
    $scope.filterObj = {};
    $scope.activeTabMap = {};
    angular.forEach($scope.tabList, function (item) {
      item.name = defaultTabNames[item.id];
    });
    applyKeywordFilter();
  };

  $http.get('data/positionList.json').then(function (res) {
    allPositions = res.data || [];
    applyKeywordFilter();
  }, function () {
    allPositions = [];
    $scope.positionList = [];
    toast.show('职位加载失败，请稍后重试');
  }).finally(function () {
    $scope.loading = false;
  });

  var tabId = '';
  $scope.tClick = function (id) {
    tabId = id;
    $scope.sheet.title = sheetTitles[id] || '';
    $scope.sheet.list = dict[id] || [];
    $scope.sheet.selectedId = $scope.filterObj[id + 'Id'] || '';
    $scope.sheet.visible = true;
  };

  $scope.sClick = function (id, name) {
    if (id) {
      angular.forEach($scope.tabList, function (item) {
        if (item.id === tabId) {
          item.name = name;
        }
      });
      $scope.filterObj[tabId + 'Id'] = id;
      $scope.activeTabMap[tabId] = true;
    } else {
      delete $scope.filterObj[tabId + 'Id'];
      delete $scope.activeTabMap[tabId];
      angular.forEach($scope.tabList, function (item) {
        if (item.id === tabId) {
          item.name = defaultTabNames[item.id];
        }
      });
    }
    $scope.sheet.visible = false;
  };
}]);
