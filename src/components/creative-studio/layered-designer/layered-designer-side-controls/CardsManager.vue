<template>
    <div class="p-3">
        <div>
            <h3 class="sidebar-item-title">
                Card(s) ({{ layeredDesignerCards.length }})
                <button
                    class="sidebar-item-action-button"
                    @click="handleCreateNewCard">
                    <icon
                        class="create-card-icon btn"
                        color="#00a2ea"
                        name="plus"
                        width="18"
                        height="18" />
                </button>
            </h3>
        </div>
        <div class="d-flex card-preview-list">
            <div
                class="layout row wrap width-100 height-100">
                <cards-manager-item
                    v-for="card in layeredDesignerCards"
                    :key="card.id"
                    :card="card"
                    :is-selected="isCurrentCard(card)"
                    @click="handleSelectCard(card)" />
            </div>
        </div>
    </div>
</template>

<script>
    import CardsManagerItem from './CardsManagerItem';
    import { mapActions, mapGetters } from 'vuex';
import { generateCardPreview } from '../utils/card-preview-generation';
import { manageCardPreviewDebounced } from '../LayeredDesigner.vue';

    export default {
        components: {
            CardsManagerItem,
        },
        computed: {
            ...mapGetters([
                'layeredDesignerCards',
                'currentCard'
            ]),
            lastCard() {
                return this.layeredDesignerCards.at(-1);
            }
        },
        methods: {
            ...mapActions([
                'createNewCard',
                'setCurrentCard',
                'setCurrentCardThumbnail'
            ]),
            handleCreateNewCard() {
                this.createNewCard();
                this.handleSelectCard(this.lastCard);
            },
            async handleSelectCard(selectedCard) {
                // we don't want to generate the card preview twice
                manageCardPreviewDebounced.cancel();

                // because the preview is generated from the current DOM
                // we have to generate the current card preview before switching to another card (because this impacts the dom)
                await generateCardPreview({
                    state: this.$store.state,
                    setThumbnailAction: this.setCurrentCardThumbnail,
                });

                this.setCurrentCard(selectedCard);
            },
            isCurrentCard(card) {
                return this.currentCard?.id === card.id;
            }
        }
    };
</script>

<style lang="scss" scoped>
.create-card-icon {
    cursor: pointer;
}

.width-100{
    width: 100%;
}

.height-100 {
    height: 100%;
}

.p-3 {
    padding: 3px;
}
</style>