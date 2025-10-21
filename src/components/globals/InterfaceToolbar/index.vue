<template>
    <div>
        <div
            ref="toolbar"
            class="toolbar">
            <div
                v-for="(section, index) in sections"
                :key="index"
                class="toolbar-section">
                <slot :name="section" />
            </div>
        </div>
    </div>
</template>

<script>
import SyncBodyClassMixin from '@/mixins/sync-body-class';
import { debounce } from 'lodash';

export default {
    components: {
    },
    mixins: [
        SyncBodyClassMixin('toolbar-active')
    ],
    props: {

    },
    data() {
        return {
            onResize: null,
            isActive: true,
        };
    },
    computed: {
        sections() {
            return Object.keys(this.$slots)
                .filter(slotName => (
                    slotName.startsWith('section-')
                ));
        }
    },
    async mounted() {
        window.addEventListener('resize', this.handleWindowSizeDebounced);

        await this.$nextTick();

        this.handleWindowSize();
    },
    activated() {
        this.isActive = true;
    },
    deactivated() {
        this.isActive = false;
    },
    destroyed() {
        window.removeEventListener('resize', this.handleWindowSizeDebounced);
    },
    methods: {
        handleWindowSizeDebounced: debounce(function() {
            this.handleWindowSize();
        }, 300),
        handleWindowSize() {

            if (!this.isActive) {
                return;
            }

            const toolbarHeight = this.$refs.toolbar?.clientHeight || 0;
            const interfaceElem = document.querySelector('.interface-container');

            if (window.innerWidth >= 1264) {
                interfaceElem.style.marginTop = toolbarHeight + 'px';
            } else {
                interfaceElem.style.marginTop = '0px';
            }
        },
    },
};
</script>

<style lang="scss">
.toolbar {
    padding: 20px;
    width: 100%;
    background-color: $alabaster-dark;
    border-bottom: 1px solid $gray-light;
    transition: max-width 0.3s ease-in-out;
    @media (min-width: $bp-md) {
        display: flex;
        padding: 0 20px;
    }
    @media (min-width: $bp-lg) {
        position: fixed;
        max-width: calc(100% - 50px);
        z-index: 100;
    }
    .sidebar-menu-open & {
        @media (min-width: $bp-lg) {
            max-width: calc(100% - 350px);
        }
    }
    .toolbar-section {
        margin: 0 0 20px 0;
        @media (min-width: $bp-md) {
            min-height: 100%;
            border-right: 1px solid $gray-light;
            padding: 20px 14px 20px 0;
            margin: 0 14px 0 0;
        }
        @media (min-width: $bp-lg) {
            min-height: 0;
            display: flex;
            align-items: center;
            flex-direction: row;
        }
        & > * {
            margin: 0 0 20px 0;
            @media (min-width: $bp-lg) {
                margin: 0 8px 0 0;
            }
            &:last-child {
                margin: 0;
            }
        }
        &:last-child {
            border-right: none;
            margin: 0;
        }
    }
}
</style>