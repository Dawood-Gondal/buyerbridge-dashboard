<template>
    <div
        class="flex col5-custom">
        <card-canvas-preview
            v-if="isSelected"
            class="card-canvas-container card-preview-item selected-card"
            :style="{width: previewWidth, height: previewHeight}" />
        <img
            v-if="!isSelected && card.thumbnail"
            :class="{ 'selected-card' : isSelected }"
            class="card-preview-item"
            :style="{width: previewWidth, height: previewHeight}"

            :src="card.thumbnail"
            :alt="card.name"
            @click="$emit('click')">
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
    import CardCanvasPreview from './../layered-designer-workspace/CardCanvasPreview';

    export default {
        components: {
            CardCanvasPreview,
        },
        props: {
            card: {
                type: Object,
                required: true
            },
            isSelected: {
                type: Boolean,
                default: false
            }
        },
        computed: {
            ...mapGetters([
                'currentCard',
            ]),
            previewHeight() {
                const cardHeight = this.card.dimensions.height;

                if (cardHeight === 1080) {
                    return '57px';
                }

                if (cardHeight === 1500) {
                    return '75px';
                }

                if (cardHeight === 1920) {
                    return '94px';
                }

                return '57px';
            },
            previewWidth() {
                const cardWidth = this.card.dimensions.width;

                if (cardWidth === 1080) {
                    return '57px';
                }

                if (cardWidth === 1000) {
                    return '53px';
                }

                if (cardWidth === 1920) {
                    return '95px';
                }

                return '57px';
            }
        }
    };
</script>

<style lang="scss" scoped>
.flex.col5-custom {
    width: 33%;
    max-width: 33%;
    flex-basis: 33%;
}
.card-preview-item {
    width: 50px;
    height: 50px;
}
.selected-card {
    border: solid 4px $blue-bg ;
}

</style>