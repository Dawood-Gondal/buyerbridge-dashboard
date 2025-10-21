<template>
    <div
        v-show="open"
        class="object-fit-picker-window">
        <div class="object-fit-picker-container">
            <div class="object-fit-picker-option">
                <div
                    :class="{'option-selected' : focusedLayer.alterations.objectFit === objectFitOptions.CONTAIN}"
                    class="object-fit-picker-option-content"
                    @click="handleObjectFit(objectFitOptions.CONTAIN)">
                    Contain
                </div>
            </div>
            <div class="object-fit-picker-option">
                <div
                    :class="{'option-selected' : focusedLayer.alterations.objectFit === objectFitOptions.COVER}"
                    class="object-fit-picker-option-content"
                    @click="handleObjectFit(objectFitOptions.COVER)">
                    Cover
                </div>
            </div>
            <div class="object-fit-picker-option">
                <div
                    :class="{'option-selected' : focusedLayer.alterations.objectFit === objectFitOptions.FILL}"
                    class="object-fit-picker-option-content"
                    @click="handleObjectFit(objectFitOptions.FILL)">
                    Fill
                </div>
            </div>

            <div class="object-fit-picker-option">
                <div
                    :class="{'option-selected' : focusedLayer.alterations.objectFit === objectFitOptions.NONE}"
                    class="object-fit-picker-option-content"
                    @click="handleObjectFit(objectFitOptions.NONE)">
                    None
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import { mapGetters, mapActions } from 'vuex';
import { FIT_TYPES } from '@/creative-studio/domain/layered-designer/models/Layer';
import EventBus from '@/event-bus';

    export default {
        props: {
            open: {
                required: true,
                type: Boolean
            }
        },
        data() {
            return {
                objectFitOptions: {
                    COVER: FIT_TYPES.COVER,
                    FILL: FIT_TYPES.FILL,
                }
            };
        },
        computed: {
            ...mapGetters([
                'focusedLayer'
            ]),
        },
        methods: {
            ...mapActions([
                'setFocusedLayerIsBeingFit',
                'setFocusedLayerObjectFit',
                'updateFocusedLayerDimensions'
            ]),
            handleObjectFit(option) {
                if(this.focusedLayer.alterations.objectFit === option) {
                    return;
                }
                this.setFocusedLayerObjectFit(option);
                EventBus.$emit('image-asset-fit', option);

            },
        }
    };
</script>
<style lang="scss">
    .object-fit-picker-window {
        position: absolute;
        left: calc(50% - 50px);
        z-index: 100;
        width: 100px;
        background: $white;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.25);
        border-radius: 5px;
        padding: 10px;
    }

    .object-fit-picker-option {
        cursor: pointer;
        padding: 1px;
    }

    .object-fit-picker-option-content {
        padding: 2px;

    }

    .object-fit-picker-option:hover{
        background-color: rgba(0, 162, 234, 0.24);
    }

    .option-selected {
        background-color: rgba(0, 162, 234, 0.24);

    }

</style>