
/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */

window.Vue = require('vue');


import Vue from 'vue';
import Vuetify from 'vuetify';
import VueClipboard from 'vue-clipboard2';

Vue.use(Vuetify, {
    theme: {
        'primary': '#51c1f7',
        'secondary': '#ed2434',
        'accent': '#1b313c',
        'error': '#F44336',
        'warning': '#ffeb3b',
        'info': '#2196F3',
        'success': '#4CAF50'
    }
});
Vue.use(VueClipboard);

// eslint-disable-next-line
const app = new Vue({
    el: '#app',
});
