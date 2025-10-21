<template>
    <div>
        <draggable-canvas
            :id="cardCanvasId"
            ref="draggable-canvas"
            :focused-layer-id="focusedLayerId"
            :resizable="false"
            :clippable="false"
            :keep-ratio="isKeepRatioActive"
            :focused-layer-asset="focusedLayerAsset"
            :focused-layer-alterations="focusedLayerAlterations"
            :focused-layer-gradient="focusedLayerGradient"
            :focused-layer-position="focusedLayerPosition"
            :style="currentCardStyle"
            :is-read-only="true"
            :current-card-style="currentCardStyle"
            class="card-canvas text-center mx-auto align-self-center">
            <canvas-layer
                v-for="layer in currentCardLayers"
                :key="layer.id + '_layer'"
                :layer="layer"
                :class="['asset-layer-' + layer.id ]"
                :is-read-only="true" />
        </draggable-canvas>
    </div>
</template>

<script>
    import { mapGetters } from 'vuex';
    import DraggableCanvas from './DraggableCanvas';
    import CanvasLayer from './canvas-layers/CanvasLayer';
    import { DEFAULT_CARD_DIMENSIONS } from '@/creative-studio/domain/layered-designer/models/Card';
    import { LinkedStatuses } from '@/creative-studio/domain/layered-designer/models/types';

    export default {
        components: {
            CanvasLayer,
            DraggableCanvas,
        },
        props: {
            scale: {
                type: Number,
                default: 0.5
            },
        },
        computed: {
            ...mapGetters([
                'currentCard',
                'currentCardLayers',
                'focusedLayer',
                'canvasZoom'
            ]),
            cardTitle() {
                if (!this.isCurrentCardSelected) {
                    return 'No card selected';
                }

                return this.currentCard.name;
            },
            isCurrentCardSelected() {
                return this.currentCard !== null;
            },
            isFocusedLayerSelected() {
                return this.focusedLayer !== null;
            },
            focusedLayerId() {
                return this.isFocusedLayerSelected ? parseInt(this.focusedLayer.id) : -1;
            },
            focusedLayerAlterations() {
                return this.focusedLayer?.alterations || {};
            },
            focusedLayerGradient() {
                return this.focusedLayer?.colorGradient || {};
            },
            focusedLayerPosition() {
                return this.focusedLayer?.position || {};
            },
            isResizeActive() {
                return this.focusedLayer?.isResizeable();
            },
            isClipActive() {
                return this.focusedLayer?.isClippable();
            },
            isKeepRatioActive() {
                return this.focusedLayer?.hasToKeepAspectRatio();
            },
            focusedLayerAsset() {
                return this.focusedLayer?.asset || {};
            },
            currentCardStyle() {
                if (!this.isCurrentCardSelected) {
                    return {
                        width: DEFAULT_CARD_DIMENSIONS.width + 'px',
                        height: DEFAULT_CARD_DIMENSIONS.height + 'px'
                    };
                }

                return {
                    width: this.currentCard.dimensions.width + 'px',
                    height: this.currentCard.dimensions.height + 'px',
                };
            },
            cardCanvasId() {
                return 'card-canvas-preview';
            },
            cardLinkedIcon() {
                let icon = '';

                switch(this?.currentCard?.dimensions?.linkedStatus) {
                    case LinkedStatuses.Main:
                    icon = 'main-link';
                    break;
                    case LinkedStatuses.Linked:
                    icon = 'linked';
                    break;
                    case LinkedStatuses.Unlinked:
                    icon = 'not-linked';
                    break;
                }
                return icon;
            },
            cardAspectRatio() {
                return this.currentCard?.dimensions?.aspectRatio || '';
            }
        },
    };
</script>

<style lang="scss" scoped>
.card-canvas-wrapper {
    margin: 0 auto;
    width: fit-content;
    height: fit-content;
    position: relative;
}
.card-canvas {
    height: 100%;
    width: 100%;
    background-color: $white;
    position: relative;
    overflow: hidden;
    box-shadow: 0 0 25px 0 rgba(0, 0, 0, 0.14);
    transform: scale(0.045);
    transform-origin: 0% 0%;
}
.asset-layer {
    width: fit-content;
    position: absolute;
    min-width: 20px;
    min-height: 20px;
}
.asset-layer .inner-canvas-layer {
    width: 100%;
    height: 100%;
}

</style>