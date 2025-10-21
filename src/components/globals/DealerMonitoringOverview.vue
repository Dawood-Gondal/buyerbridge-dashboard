<template>
    <component
        :is="rootComponent"
        :class="wrapperClass">
        <slot name="before" />
        <template v-for="(g, groupName) in monitorGroups">
            <slot
                name="monitor-groups"
                :group="g"
                :group-name="groupName"
                :monitor-data="monitorData" />
        </template>
        <slot name="after" />
    </component>
</template>


<script>

export default {
    props: {
        rootComponent: {
            type: String,
            default: 'tr'
        },
        className: {
            type: String,
            default: ''
        },
        dealer: {
            type: Object,
            required: true
        },
        group: {
            type: Boolean,
            default: true,
        },
        monitorGroups: {
            type: Array,
            default: () => []
        },
    },
    data() {
        return {
            loading: true,
            animateIn: false,
            monitorData: null
        };
    },
    computed: {
        wrapperClass() {
            return 'status-icons ' + this.className + (this.animateIn ? ' loaded'  : '');
        }
    },
    watch: {
        monitorData() {
            this.$emit('data-loaded', this.monitorData, this.dealer.id);
        },
        loading() {
            if (!this.loading) {
                setTimeout(() => {
                    this.animateIn = true;
                }, 100);
            }
        }
    },
    created() {
        this.getMonitorStatus();
    },
    methods: {
        getMonitorStatus() {
            this.monitorData = this.dealer.alerts.data;
            this.loading = false;
        },
    }
};
</script>

<style lang="scss">

.status-icons {
    .status-field {
        opacity: 0;
        transition: opacity 0.3s ease-in;
    }
    &.loaded {
        .status-field {
            opacity: 1;
        }
    }
}

.status-empty {
    width: 25px;
    padding: 5px;
    display: inline-block;
    span {
        transform: rotate(38deg);
        display: block;
        font-size: 17px;
        font-weight: 300;
        color: $gray;
    }
}
</style>
