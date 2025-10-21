<template>
    <div>
        <div ref="scrollTarget" />
        <div class="mx-5">
            <styled-alert
                v-if="error"
                type="error">
                {{ error }}
            </styled-alert>
        </div>
        <v-data-table
            :headers="headers"
            :items="listings"
            :loading="loading"
            :pagination.sync="pagination"
            :total-items="totalItems"
            :rows-per-page-items="[5,10,25,50]"
            :style="{
                minWidth: '1000px'
            }"
            class="styled-table marketplace-listings-table">
            <template #items="{ item, index }">
                <tr
                    :class="[
                        index % 2 ? 'row-even' : 'row-odd'
                    ]">
                    <td class="py-2">
                        {{ item.listing.year }}
                    </td>
                    <td class="py-2">
                        {{ item.listing.make }}
                    </td>
                    <td class="py-2">
                        {{ item.listing.model }}
                    </td>
                    <td class="py-2">
                        {{ item.listing.trim }}
                    </td>
                    <td class="py-2">
                        {{ item.listing.price }}
                    </td>
                    <td class="py-2">
                        {{ item.listing.images.length }}
                    </td>
                    <td
                        v-if="(item.marketplace_tasks.data[0] ? item.marketplace_tasks.data[0].operation : []) !== 'delete'"
                        class="py-2">
                        <action-button
                            icon="download"
                            :class="{disabled: isDownloadingNow(index)}"
                            :loading="isDownloadingNow(index)"
                            @click="downloadImages(item.vehicle_id, item.listing.images.length, index)" />
                    </td>
                    <td v-else>
                        <action-button
                            icon="download"
                            class="disabled" />
                    </td>
                    <td class="py-2">
                        <template v-if="item.marketplace_tasks.data.length">
                            {{ item.marketplace_tasks.data[0].operation | capitalize }}
                        </template>
                        <template v-else>
                            Up to Date
                        </template>
                    </td>
                    <td class="py-2">
                        {{ $moment.utc(item.created_at.date).local().fromNow() }}
                    </td>
                    <td class="py-2">
                        {{ $moment.utc(item.updated_at.date).local().fromNow() }}
                    </td>
                    <td class="py-2 text-xs-right">
                        <div class="layout">
                            <action-button
                                icon="marketplace"
                                class="mr-4"
                                :href="item.listing_url"
                                target="_blank">
                                View Listing
                            </action-button>
                        </div>
                    </td>
                </tr>
            </template>
            <template slot="progress">
                <loader />
            </template>
        </v-data-table>
    </div>
</template>

<script>
import ActionButton from '@/components/globals/ActionButton';
import Loader from '@/components/globals/Loader';
import ApiQuery from '@/api-query';
import { mapState } from 'vuex';
import { isEqual } from 'lodash';
import axios from 'axios';
import StyledAlert from '@/components/globals/StyledAlert';

export default {
    name: 'ActiveListingsTable',
    components: {
        Loader,
        ActionButton,
        StyledAlert
    },
    data() {
        return {
            loading: true,
            currentDownloads: [],
            error: null,
            updatedAt: new Date(),
            listings: [],
            pagination: {
                sortBy: 'created_at',
                descending: true,
                page: 1,
                rowsPerPage: 25,
                totalItems: 0
            },
            totalItems: 0,
            headers: [
                {
                    text: 'Year',
                    value: 'listing.year',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Make',
                    value: 'listing.make',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Model',
                    value: 'listing.model',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Trim',
                    value: 'listing.trim',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Price',
                    value: 'listing.price',
                    align: 'left',
                    sortable: true,
                },
                {
                    text: 'Images',
                    value: 'listing.images',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Download Images',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Status',
                    align: 'left',
                    sortable: false,
                    value: 'status',
                },
                {
                    text: 'Created',
                    align: 'left',
                    value: 'created_at',
                    width: '140px',
                    sortable: false,
                },
                {
                    text: 'Updated',
                    align: 'left',
                    value: 'updated_at',
                    width: '140px',
                    sortable: false,
                },
                {
                    text: '',
                    align: 'left',
                    width: '120px',
                    sortable: false
                },
            ]
        };
    },
    computed: {
        ...mapState({
            currentDealerId: (state) => state.dealer.currentDealerId,
            currentDealer: (state) => state.dealer.currentDealer,
            userToken: (state) => state.user.token
        }),
    },
    watch: {
        pagination(newValue, oldValue) {
            if (!isEqual(newValue, oldValue)) {
                this.loadListings();
                this.scrollToTop();
            }
        },
        currentDealerId() {
            this.loadListings();
        }
    },
    created() {
        this.loadListings();
    },
    methods: {
        isDownloadingNow(index) {
            const isDownloading = (index === this.currentDownloads.find(e => e === index)) ? true : false;
            return isDownloading;
        },
        async downloadImages(vehicle_id, imageCount, index) {
            try {
                this.currentDownloads.push(index);

                const url =`${process.env.VUE_APP_VEHICLE_IMAGE_SERVICE_BASE_URL}/api/vehicles/${vehicle_id}/images`;
                const response = await axios.get(url, {
                    params: {
                        format: 's3',
                        page_size: imageCount
                    },
                    headers: {
                        'Authorization': `Bearer ${this.userToken}`,
                        'Accept': 'application/zip'
                    }
                });

                const link = document.createElement('a');
                link.href = response.data.file_url;
                link.setAttribute('download', `${vehicle_id}-images.zip`);
                document.body.appendChild(link);
                link.click();

            } catch(error) {
                console.error('Error download images', error.response || error);
                this.error = 'Error downloading images. Please try again or contact support if the problem continues.';
                this.scrollToTop();
            } finally {
                const currentDownloadIndex = this.currentDownloads.indexOf(index);
                this.currentDownloads.splice(currentDownloadIndex, 1);
            }
        },
        scrollToTop() {
            this.$scrollTo(
                this.$refs.scrollTarget,
                500,
                {
                    offset: -150
                }
            );
        },
        async loadListings() {
            try {
                this.loading = true;
                this.error = null;

                const apiQuery = new ApiQuery(`dealers/${this.currentDealerId}/published-facebook-marketplace-listings`);

                apiQuery
                    .setPaginationOptionsFromVuetifyDataTable(this.pagination)
                    .withRelationships('published_marketplace_listings.marketplace_tasks');

                const response = await apiQuery.get();
                this.listings = response.data.data;
                this.totalItems = response.data.meta.total;

            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },
    },
};
</script>

<style lang="scss">
.marketplace-listings-table {
    .v-table__overflow {
        margin: 0 auto 30px;
        padding: 0 5px;
        width: calc(100% - 70px);
    }
}
.disabled{
    pointer-events: none;
}
</style>

