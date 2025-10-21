module.exports = {
    runtimeCompiler: true,
    productionSourceMap: process.env.VUE_APP_PRODUCTION_SOURCEMAP ? Boolean(process.env.VUE_APP_PRODUCTION_SOURCEMAP) : false,
    chainWebpack: config => {
        config.plugin('VuetifyLoaderPlugin').tap(args => [{
            match(originalTag, { kebabTag, camelTag, path, component }) {
                if (kebabTag.startsWith('core-')) {
                    return [camelTag, `import ${camelTag} from '@/components/core/${camelTag.substring(4)}.vue'`]
                }
            }
        }]),
            config.module.rules.delete('eslint');
    },
    css: {
        loaderOptions: {
            scss: {
                additionalData: `
                    @import "@/assets/scss/variables.scss";
                    @import "@/assets/scss/icons/variables.scss";
                `
            }
        }
    }
};