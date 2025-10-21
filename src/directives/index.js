import ClickOutside from 'vue-click-outside';
import Intersect from './Intersect';

export default {
  install(Vue) {
    Vue.directive('outside-click', ClickOutside);
    Vue.directive('intersect', Intersect);
  }
};