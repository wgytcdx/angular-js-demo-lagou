/**
 * Created by liangweibang on 2017/2/13.
 */
'use strict';

var app = angular.module('app', ['ui.router', 'ngCookies', 'validation']);

/**
 * Created by liangweibang on 2017/2/15.
 */
'use strict';
angular.module('app').value('dict', {}).run(['dict', '$http', function (dict, $http) {
  $http.get('data/city.json').then(function (res) {
    dict.city = res.data;
  });
  $http.get('data/salary.json').then(function (res) {
    dict.salary = res.data;
  });
  $http.get('data/scale.json').then(function (res) {
    dict.scale = res.data;
  });
}]);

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

/**
 * Created by liangweibang on 2017/2/13.
 */
'use strict';

angular.module('app').config(['$stateProvider', '$urlRouterProvider', function ($stateProvider, $urlRouterProvider) {
  $stateProvider.state('main', {
    url: '/main',
    templateUrl: 'view/main.html',
    controller: 'mainCtrl'
  }).state('position', {
    url: '/position/:id',
    templateUrl: 'view/position.html',
    controller: 'positionCtrl'
  }).state('company', {
    url: '/company/:id',
    templateUrl: 'view/company.html',
    controller: 'companyCtrl'
  }).state('search', {
    url: '/search',
    templateUrl: 'view/search.html',
    controller: 'searchCtrl'
  }).state('login', {
    url: '/login',
    templateUrl: 'view/login.html',
    controller: 'loginCtrl'
  }).state('register', {
    url: '/register',
    templateUrl: 'view/register.html',
    controller: 'registerCtrl'
  }).state('post', {
    url: '/post',
    templateUrl: 'view/post.html',
    controller: 'postCtrl'
  }).state('me', {
    url: '/me',
    templateUrl: 'view/me.html',
    controller: 'meCtrl'
  }).state('favorite', {
    url: '/favorite',
    templateUrl: 'view/favorite.html',
    controller: 'favoriteCtrl'
  });
  $urlRouterProvider.otherwise('main');
}]);

/**
 * Created by liangweibang on 2017/2/15.
 */
'use strict';
angular.module('app').config(['$validationProvider', function ($validationProvider) {
  var expression = {
    phone: /^1[\d]{10}$/,
    password: function (value) {
      return (value || '').length > 5;
    },
    required: function (value) {
      return !!value;
    }
  };

  var defaultMsg = {
    phone: {
      success: '',
      error: '必须是11位手机号'
    },
    password: {
      success: '',
      error: '长度至少6位'
    },
    required: {
      success: '',
      error: '不能为空'
    }
  };

  $validationProvider.setExpression(expression).setDefaultMsg(defaultMsg);
}]);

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

/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('favoriteCtrl', ['$scope', '$http', '$state', 'toast', function ($scope, $http, $state, toast) {
  $scope.loading = true;
  $http.get('data/myFavorite.json').then(function (res) {
    $scope.list = res.data;
  }, function () {
    $scope.list = [];
    toast.show('收藏列表加载失败');
  }).finally(function () {
    $scope.loading = false;
  });

  $scope.goMain = function () {
    $state.go('main');
  };
}]);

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

/**
 * Created by liangweibang on 2017/2/13.
 */

angular.module('app').controller('mainCtrl', ['$scope', '$http', 'toast', function ($scope, $http, toast) {
  $scope.loading = true;
  $http.get('data/positionList.json').then(function (res) {
    $scope.list = res.data;
  }, function () {
    $scope.list = [];
    toast.show('职位列表加载失败，请稍后重试');
  }).finally(function () {
    $scope.loading = false;
  });
}]);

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

/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').directive('appCompany', [function () {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/company.html',
    scope: {
      isActive: '=',
      com: '='
    }
  };
}]);

/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').directive('appFoot', [function () {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/foot.html'
  }
}]);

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

/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').directive('appHeadBar', ['$state', function ($state) {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/headBar.html',
    scope: {
      text: '@'
    },
    link: function ($scope) {
      $scope.back = function () {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          $state.go('main');
        }
      };
    }
  };
}]);

/**
 * Created by liangweibang on 2017/2/14.
 */
'use strict';
angular.module('app').directive('appPositionClass', [function () {
  return {
    restrict: 'A',
    replace: true,
    scope: {
      com: '=',
      isActive: '='
    },
    templateUrl: 'view/template/positionClass.html',
    link: function ($scope) {
      $scope.showPositionList = function (index) {
        $scope.positionList = $scope.com.positionClass[index].positionList;
        $scope.isActive = index;
      };

      $scope.$watch('com', function (newVal, oldVal, scope) {
        if (newVal) {
          $scope.showPositionList(0)
        }
      });
    }
  }
}]);

/**
 * Created by liangweibang on 2017/2/13.
 */
angular.module('app').directive('appPositionInfo', ['$http', 'toast', function ($http, toast) {
  return {
    restrict: 'A',
    replace: true,
    templateUrl: 'view/template/positionInfo.html',
    scope: {
      isActive: '=',
      isLogin: '=',
      pos: '='
    },
    link: function ($scope) {
      $scope.$watch('pos', function (newVal) {
        if (newVal) {
          $scope.pos.select = $scope.pos.select || false;
        }
      });
      $scope.favorite = function () {
        if (!$scope.pos) {
          return;
        }
        $http.post('data/favorite.json', {
          id: $scope.pos.id,
          select: !$scope.pos.select
        }).then(function () {
          $scope.pos.select = !$scope.pos.select;
          toast.show($scope.pos.select ? '已收藏该职位' : '已取消收藏');
        }, function () {
          toast.show('操作失败，请重试');
        });
      };
    }
  };
}]);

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

/**
 * Created by liangweibang on 2017/2/15.
 */
angular.module('app').directive('appSheet', [function () {
  return {
    restrict: 'A',
    replace: true,
    scope: {
      list: '=',
      visible: '=',
      title: '@',
      selectedId: '=',
      select: '&'
    },
    templateUrl: 'view/template/sheet.html'
  };
}]);

/**
 * Created by liangweibang on 2017/2/15.
 */
angular.module('app').directive('appTab', [function () {
  return {
    restrict: 'A',
    replace: true,
    scope: {
      list: '=',
      tabClick: '&',
      defaultFirst: '@',
      hasDropdown: '@',
      activeMap: '='
    },
    templateUrl: 'view/template/tab.html',
    link: function ($scope) {
      $scope.$watch('list', function (newVal) {
        if ($scope.defaultFirst === 'true' && newVal && newVal.length && !$scope.selectId) {
          $scope.selectId = newVal[0].id;
        }
      });
      $scope.isTabActive = function (tab) {
        if ($scope.activeMap) {
          return !!$scope.activeMap[tab.id];
        }
        return $scope.selectId === tab.id;
      };
      $scope.click = function (tab) {
        $scope.selectId = tab.id;
        $scope.tabClick(tab);
      };
    }
  };
}]);

/**
 * Created by liangweibang on 2017/2/15.
 */
angular.module('app').filter('filterByObj', [function () {
  return function (list, obj) {
    var result = [];
    angular.forEach(list, function (item) {
      var isEqual = true;
      for (var e in obj) {
        if (item[e] !== obj[e]) {
          isEqual = false;
        }
      }
      if (isEqual) {
        result.push(item);
      }
    });
    return result;
  }
}]);

/**
 * Created by liangweibang on 2017/2/15.
 */
'use strict';

angular.module('app').service('cache', ['$cookies', function ($cookies) {
  this.put = function (key, value) {
    $cookies.put(key, value);
  };
  this.get = function (key) {
    return $cookies.get(key);
  };
  this.remove = function (key) {
    $cookies.remove(key);
  };
}]);

/**
 * Global lightweight toast notification service and directive.
 */
'use strict';

angular.module('app').service('toast', ['$rootScope', '$timeout', function ($rootScope, $timeout) {
  var timer = null;
  this.show = function (message, duration) {
    if (timer) {
      $timeout.cancel(timer);
    }
    $rootScope.toastMessage = message;
    timer = $timeout(function () {
      $rootScope.toastMessage = '';
      timer = null;
    }, duration || 1800);
  };
}]).directive('appToast', [function () {
  return {
    restrict: 'A',
    replace: true,
    template: '<div class="app-toast" ng-show="toastMessage" ng-bind="toastMessage"></div>'
  };
}]);
