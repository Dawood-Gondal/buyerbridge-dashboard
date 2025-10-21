<template>
    <div>
        <div
            v-for="position in anchorPositions"
            :key="position"
            :class="[position + '-option', {'anchor-active' : isAnchorOptionActive(position) }]"
            class="anchor-option"
            @click="onPositionClick(position)" />
    </div>
</template>
<script>
    import { mapActions } from 'vuex';

    import { ANCHOR_POSITIONS } from '@/creative-studio/domain/layered-designer/models/Layer';

export default {
        props: {
            focusedLayer: {
                required: false,
                type: Object,
                default() {
                    return {};
                }
            }
        },
        data() {
            return {
                anchorPositions: {}
            };
        },
        created() {
            this.anchorPositions = ANCHOR_POSITIONS;
        },
        methods: {
            ...mapActions([
                'updateFocusedLayerAnchorPosition'
            ]),
            onPositionClick(position) {
                if (this.focusedLayer === null) {
                    return;
                }
                if (position === this.focusedLayer.anchorPosition) {
                    this.updateFocusedLayerAnchorPosition(null);
                    return;
                }
                this.updateFocusedLayerAnchorPosition(position);
            },
            isAnchorOptionActive(position) {
                return this.focusedLayer?.anchorPosition === position;
            }
        }
    };
</script>

<style lang="scss" scoped>

.anchor-option {
    position: absolute;
    width: 35px;
    height: 35px;
    border: solid rgba(143, 158, 166, 0.3);
    border-width: 0 5px 5px 0;
    z-index: 2;
    cursor: pointer;
}

.anchor-option.anchor-active {
    border-color: $blue-bg;
}

.top-left-option {
    top: 45px;
    left: -15px;
    transform: rotate(-180deg);
}

.top-right-option {
    top: 45px;
    right: -15px;
    transform: rotate(-90deg);
}

.bottom-left-option {
    bottom: -15px;
    left: -15px;
    transform: rotate(90deg);
}

.bottom-right-option {
    bottom: -15px;
    right: -15px;
}

.top-option {
    top: 15px;
    right: 50%;
    border-width: 0 0 5px 0;
}

.left-option {
    top: 50%;
    left: -15px;
    border-width: 0 0 0 5px;
}

.right-option {
    top: 50%;
    right: -15px;
    border-width: 0 5px 0 0;
}

.bottom-option {
    bottom: -20px;
    right: 50%;
    border-width: 0 0 5px 0;
}
</style>