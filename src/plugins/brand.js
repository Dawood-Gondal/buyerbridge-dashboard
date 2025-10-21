import store from '../store';

const BrandPlugin = {
    install(Vue, options) {
        Vue.prototype.$brand = store.state.brand;
    }
};

export default BrandPlugin;
