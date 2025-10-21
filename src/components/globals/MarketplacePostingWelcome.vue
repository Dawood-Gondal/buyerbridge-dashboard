<template>
    <div class="pt-5 px-5">
        <!-- <marketplace-posting-tutorial-slideout
            v-model="watchTutorialSlideoutOpen" /> -->
        <div
            class="top-section">
            <div class="">
                <p>
                    Managing inventory on Facebook can be a daunting task.
                    Just trying to understand what changes to make is a task in itself let
                    alone managing the nuances of maintaining images &amp; ensuring
                    that sold inventory is removed quickly.<br>
                    <br>
                    <!-- To get started, <a @click.prevent="watchTutorialSlideoutOpen = !watchTutorialSlideoutOpen">watch this video</a>
                    and <a @click.prevent="$emit('start-posting', true)">start posting</a> when you're ready -->
                    To get started <a @click.prevent="$emit('start-posting', true)">start posting</a> when you're ready
                </p>
            </div>

            <!-- <div class="">
                <a
                    class="watch-more-btn d-flex"
                    @click.prevent="watchTutorialSlideoutOpen = !watchTutorialSlideoutOpen">
                    <i class="v-icon material-icons play-icon mx-2">play_arrow</i>
                    <p class="watch-more-text">Watch tutorial</p>
                </a>
            </div> -->
        </div>

        <div v-if="showHelpSection">
            <div class="help-columns">
                <div class="">
                    <v-layout class="column align-center justify-center">
                        <div class="instruction-step">
                            <p>1</p>
                        </div>
                        <div class="medium-image">
                            <img src="/img/marketplace-tool-step-1.png">
                        </div>
                        <div>
                            <h3 class="py-3">
                                Click "Start Posting" to open our helper
                            </h3>
                            <p>
                                The posting helper will walk you through
                                each add, update &amp; delete task and explain
                                exactly what you need to do
                            </p>
                        </div>
                    </v-layout>
                </div>
                <div class="">
                    <v-layout class="column align-center justify-space-around">
                        <div class="instruction-step">
                            <p>2</p>
                        </div>
                        <div class="medium-image">
                            <img src="/img/marketplace-tool-step-2.png">
                        </div>
                        <div>
                            <h3 class="py-3">
                                On add &amp; update tasks you will be guided to Facebook's posting form
                            </h3>
                            <p>
                                The posting helper will walk you through each
                                add, update &amp; delete task and explain exactly
                                what you need to do
                            </p>
                        </div>
                    </v-layout>
                </div>
                <div class="">
                    <v-layout class="column align-center justify-space-around">
                        <div class="instruction-step">
                            <p>3</p>
                        </div>
                        <div class="medium-image">
                            <img src="/img/marketplace-tool-step-3.png">
                        </div>

                        <div>
                            <h3 class="py-3">
                                Copy &amp; paste updated values into Facebook
                            </h3>
                            <p>
                                The tool will surface only the fields you need to
                                populate and make it easy to copy the data into
                                Facebook
                            </p>
                        </div>
                    </v-layout>
                </div>
                <div class="">
                    <v-layout class="column align-center justify-space-around">
                        <div class="instruction-step">
                            <p>4</p>
                        </div>
                        <div class="medium-image">
                            <img src="/img/marketplace-tool-step-4.png">
                        </div>

                        <div>
                            <h3 class="py-3">
                                Once you've added a vehicle enter the resulting URL
                            </h3>
                            <p>
                                When you've completed any task to add a
                                vehicle take the resulting URL from Facebook
                                and enter it in BuyerBridge
                            </p>
                        </div>
                    </v-layout>
                </div>
            </div>
        </div>
        <div class="mt-3">
            <a
                v-if="showHelpSection"
                class="d-flex justify-end"
                @click.prevent="showHelpSection = false">Hide this</a>
            <a
                v-else
                class="d-flex justify-end"
                @click.prevent="showHelpSection = true">Show steps</a>
            <v-divider
                v-if="showHelpSection"
                class="my-4" />
        </div>
    </div>
</template>

<script>
//import MarketplacePostingTutorialSlideout from './MarketplacePostingTutorialSlideout';

export default {
    name: 'MarketingPostingWelcome',
    components: {
        //MarketplacePostingTutorialSlideout
    },
    data() {
        return {
            watchTutorialSlideoutOpen: false,
        };
    },
    computed: {
        showHelpSection: {
            get() {
                return !this.$store.state.settings.userData?.hideMarketplacePostingHelp || false;
            },
            set(value) {
                this.$store.dispatch('updateUserData', {
                    hideMarketplacePostingHelp: !value
                });
            }
        }
    }
};
</script>

<style lang="scss" scoped>

.top-section {
    display: flex;
    align-items: center;
    padding-bottom: 30px;
    border-bottom: 1px solid $gray-light;
    & > div {
        &:nth-child(2) {
            margin-left: 40px;
            flex: 1;
        }
    }
}

.watch-more-btn {
    justify-content: center;
    align-items: center;
    text-decoration: none;
    i.play-icon {
        width: 40px;
        height: 40px;
        border: 2px solid #00a2ea;
        border-radius: 6px;
    }
    p {
        white-space: nowrap;
    }
}

.watch-more-text {
    font-size: 16px;
    color: #00a2ea;
    font-weight: 600;
    background-color: "red";
}

.intructions-description {
    font-size: 16px;
    font-weight: 400;
    line-height: 25px;
    color: #4a4a4a;
}

.instruction-step {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #00a2ea;
    margin-bottom: 20px;
    color: white;
    @media (min-width: $bp-md) {
        margin-top: -30px;
    }
    p {
        padding: 5px;
        text-align: center;
        font-size: 21px;
        font-weight: 800;
    }
}

.help-columns {
    @media (min-width: $bp-md) {
        display: flex;
        padding-top: 60px;
        margin: 0 -30px;
    }
    & > div {

        padding: 30px 0;
        border-bottom: 1px solid $gray-light;
        @media (min-width: $bp-md) {
            flex: 1;
            padding: 10px 30px 30px;
            border-right: 1px solid $gray-light;
            border-bottom: none;
        }
        &:last-child {
            border-right: none;
            border-bottom: none;
        }
    }
}
.medium-image {
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
        max-width: 190px;
        max-height: 150px;
        @media (min-width: $bp-md) {
            max-width: 100%;
            max-height: 150px;
        }
        @media (min-width: $bp-lg) {
            max-width: 220px;
            max-height: 190px;
        }
    }
}
</style>
