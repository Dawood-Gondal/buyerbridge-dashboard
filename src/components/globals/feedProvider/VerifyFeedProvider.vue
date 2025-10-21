<template>
    <div>
        <loader v-if="loadingVehicles" />
        <div v-else>
            <div class="layout">
                <div class="flex">
                    <h3>
                        Processing Complete
                    </h3>
                    <p>
                        We have successfully processed inventory for DU Auto Group.
                        Please review the details and sample vehicles below to ensure
                        that everything looks correct before closing this process.
                    </p>
                </div>
            </div>
            <verify-feed-complete-graph
                v-model="graphData" />
            <div class="layout">
                <div class="flex">
                    <h3>
                        Example Vehicles
                    </h3>
                    <p>
                        We’ve selected some random vehicles from your feed below.
                        Please review each field against the actual VDP to ensure
                        the data is accurate.
                    </p>
                </div>
            </div>
            <verify-feed-vehicles
                v-model="vehicles" />
            <div class="layout align-center mt-5">
                <div class="mr-3">
                    <strong>Does something look off?</strong> If you’re not able to verify
                    all of the steps above please contact support!
                </div>
                <styled-button
                    class="grow"
                    @click="handleContactSupportClick">
                    Contact Support
                </styled-button>
            </div>
        </div>
    </div>
</template>

<script>
import StyledButton from '@/components/globals/StyledButton';
import VerifyFeedCompleteGraph from './VerifyFeedCompleteGraph';
import VerifyFeedVehicles from './VerifyFeedVehicles';
import Loader from '@/components/globals/Loader.vue';
export default {
    components: {
        StyledButton,
        VerifyFeedCompleteGraph,
        VerifyFeedVehicles,
        Loader,
    },
    props: {
        dealer: {
            type: Object,
            required: true
        },
    },
    data() {
        return {
            graphData: {},
            vehicles: [],
            loadingVehicles: true
        };
    },
    computed: {
        website() {
            if (!this.dealer.site_base_url) {
                return null;
            }
            const url = new URL(this.dealer.site_base_url);
            return url.hostname;
        }
    },
    created() {
        this.getVehicles();
    },
    methods: {
        async getVehicles() {
            this.graphData = {
                total: 325,
                new: 49,
                used: 401,
                cpo: 50,
            };

            try {
                const response = await this.$http.post('dealers/'+this.dealer.id+'/vehicles/search', {
                    query: {
                        bool: {
                            must: [
                                {
                                    function_score: {
                                        random_score: {
                                            field: '_seq_no'
                                        }
                                    }
                                }
                            ]
                        }
                    },
                    size: 3
                });

                this.vehicles = response.data.hits.hits.map(hit => hit._source);

                console.log(this.vehicles);
            } finally {
                this.loadingVehicles = false;
            }
        },
        handleContactSupportClick() {
            this.$store.dispatch('createTicket');
        }
    }

};
</script>

<style lang="scss" scoped>
    .dealer-info,
    .dealer-map {
        flex: 1;
        padding: 30px;
    }
    .dealer-info {
        display: flex;
        flex-wrap: wrap;
    }
    .property {
        width: 50%;
        .label {
            font-size: 12px;
            color: $gray-text;
            margin: 0;
        }
        .value {
            margin-left: 10px;
        }
    }
</style>