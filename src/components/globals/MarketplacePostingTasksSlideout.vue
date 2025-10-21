<template>
    <styled-slideout
        class="posting-add-slideout"
        :label="heading"
        :value="value"
        :width="700"
        @input="$emit('input', $event)">
        <div
            v-if="loading"
            class="text-xs-center pa-5">
            <loader />
        </div>
        <template v-else-if="currentTask">
            <div class="layout align-start mt-4 ml-4 mr-4 posting-add-title">
                <div class="flex md3">
                    <data-field>
                        <template #label>
                            Dealer
                        </template>
                        {{ currentTask.dealer.name }}
                    </data-field>
                </div>
                <div class="flex md5">
                    <data-field
                        v-if="currentTask.operation === 'add'">
                        <template #label>
                            Vehicle
                        </template>
                        <a
                            :href="vdpUrl"
                            target="_blank">
                            {{ vehicleName }}
                        </a>
                        <div class="vin-field">
                            <strong>VIN:</strong>
                            <span>
                                {{ currentTask.vehicle.vin }}
                            </span>
                            <action-button
                                icon="copy"
                                height="12"
                                width="12"
                                @click="copyValue(currentTask.vehicle.vin, 'VIN')" />
                        </div>
                        <div class="vin-field">
                            <strong>Stock Number:</strong>
                            <span>
                                {{ currentTask.vehicle.stock_number }}
                            </span>
                        </div>
                    </data-field>
                    <data-field
                        v-else>
                        <template #label>
                            Vehicle
                        </template>
                        {{ vehicleName }}
                    </data-field>
                </div>
                <div class="flex md3">
                    <data-field>
                        <template #label>
                            Download Images
                        </template>
                        <action-button
                            v-if="currentTask.operation !== 'delete'"
                            icon="download"
                            :class="{disabled: imagesHeaderLoading}"
                            :loading="imagesHeaderLoading"
                            @click="onDownloadImages({}, true)" />
                    </data-field>
                </div>
                <div class="flex md1">
                    <data-field>
                        <template #label>
                            Action
                        </template>
                        {{ currentTask.operation | capitalize }}
                    </data-field>
                </div>
            </div>
            <v-divider class="mt-4" />
            <v-alert
                type="error"
                :value="error"
                class="mt-4 ml-4 mr-4">
                {{ error }}
            </v-alert>
            <div class="layout mt-4 ml-4 mr-4">
                <p class="pl-4 posting-add-header">
                    Follow the steps below
                </p>
            </div>
            <div class="layout mt-4 ml-4 mr-4 posting-add-content">
                <div class="flex ml-4 mr-4">
                    <template v-if="currentTask.operation === 'add'">
                        <div class="layout xs12">
                            <div class="step">
                                <p>1</p>
                            </div>
                            <div>
                                <p class="ml-4 pt-2">
                                    First, open the Marketplace listing form:
                                </p>
                            </div>
                        </div>
                        <div class="desc-part">
                            <styled-button
                                :href="`https://www.facebook.com/marketplace/create/vehicle/?ref=motors_verticals_hub&seller_page_id=${facebookPageId}`"
                                target="_blank">
                                OPEN FACEBOOK LISTING FORM
                            </styled-button>
                            <span class="ml-3">
                                or
                                <styled-tooltip
                                    position="top"
                                    class="manage-inventory-tooltip"
                                    high-index>
                                    <template #content>
                                        Some users have seen issues using the direct link to the left
                                        where Facebook never "Interacts as..." the page.  While routing
                                        through "Manage Inventory" isn't a guaranteed fix to the issue
                                        it's been reported that it sometimes resolves it.
                                    </template>
                                    <a
                                        :href="`https://www.facebook.com/${facebookPageId}/manage_inventory`"
                                        target="_blank">
                                        open manage inventory
                                    </a>
                                </styled-tooltip>
                            </span>
                        </div>
                    </template>
                    <template v-else-if="currentTask.operation === 'update'">
                        <div class="layout xs12">
                            <div class="step">
                                <p>1</p>
                            </div>
                            <div>
                                <p class="ml-4 pt-2">
                                    First, click the button below to edit the original listing:
                                </p>
                            </div>
                        </div>
                        <div class="desc-part">
                            <styled-button
                                :href="`https://www.facebook.com/marketplace/edit/?listing_id=${facebookListingId}`"
                                target="_blank">
                                EDIT THE LISTING
                            </styled-button>
                        </div>
                    </template>
                    <template v-else-if="currentTask.operation === 'delete'">
                        <div class="layout xs12">
                            <div class="step">
                                <p>1</p>
                            </div>
                            <div>
                                <p class="ml-4 pt-2">
                                    First, open the original Marketplace listing:
                                </p>
                            </div>
                        </div>
                        <div class="desc-part">
                            <styled-button
                                :href="currentTask.listing_url"
                                target="_blank">
                                OPEN LISTING
                            </styled-button>
                        </div>
                        <div class="layout xs12">
                            <div class="step">
                                <p>2</p>
                            </div>
                            <div>
                                <p class="ml-4 pt-2">
                                    Then click "Mark as Sold"
                                </p>
                            </div>
                        </div>
                    </template>
                    <template v-if="currentTask.operation === 'add' || currentTask.operation === 'update'">
                        <div class="layout xs12">
                            <div class="step">
                                <p>2</p>
                            </div>
                            <div>
                                <p class="ml-4 pt-2">
                                    Then copy &amp; paste the fields below into the appropriate listing fields:
                                </p>
                            </div>
                        </div>
                        <div class="mb-4 mt-2">
                            <table class="table">
                                <thead>
                                    <tr class="thead-updates">
                                        <th colspan="3">
                                            Updates
                                        </th>
                                    </tr>
                                    <tr>
                                        <th>
                                            Field
                                        </th>
                                        <th>
                                            Value
                                        </th>
                                        <th />
                                        <th :style="{ width: '120px' }" />
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="(config, index) in taskFields"
                                        :key="config.field"
                                        :class="{
                                            'row-odd': index % 2,
                                            'row-complete': config.complete
                                        }">
                                        <td>{{ config.label }}</td>
                                        <td>
                                            <div class="layout">
                                                <a @click.prevent="config.handler(config)">
                                                    {{ config.valueLabel }}
                                                </a>
                                                <styled-selector
                                                    v-if="config.field === 'images'"
                                                    v-model="imageCount"
                                                    :items="imageCounts"
                                                    item-text="name"
                                                    item-value="value"
                                                    class="ml-3"
                                                    return-value />
                                            </div>
                                        </td>
                                        <td class="pl-1">
                                            <action-button
                                                :icon="config.icon"
                                                :loading="config.loading"
                                                @click="config.handler(config)" />
                                        </td>
                                        <td>
                                            <icon
                                                class="complete-icon"
                                                name="check"
                                                color="blue"
                                                size="15" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </template>
                    <v-form
                        ref="form"
                        v-model="valid"
                        @submit.prevent="() => null">
                        <template v-if="currentTask.operation === 'add'">
                            <div class="layout xs12">
                                <div class="step">
                                    <p>3</p>
                                </div>
                                <div>
                                    <p class="ml-4 pt-2">
                                        Enter the resulting listing URL once saved:
                                    </p>
                                </div>
                            </div>
                            <div class="desc-part">
                                <v-text-field
                                    v-model="listingUrl"
                                    name="listingUrl"
                                    label="LISTING URL"
                                    class="styled-field"
                                    placeholder="Enter URL..."
                                    :rules="listingUrlRules" />
                            </div>
                        </template>
                        <v-alert
                            type="error"
                            :value="taskUpdateError"
                            class="mt-4">
                            {{ taskUpdateError }}
                        </v-alert>
                        <div class="layout justify-center mt-5 ml-4 mr-4">
                            <styled-button
                                :loading="taskUpdateLoading"
                                @click="onComplete()">
                                {{ (meta.current_page === meta.last_page) ? 'COMPLETE' : 'COMPLETE & NEXT' }}
                            </styled-button>
                        </div>
                    </v-form>
                    <v-divider class="mt-4" />
                    <div class="flex xs12 mt-4">
                        <p>If this record is of no use you can elect one of the options below (Optional)</p>
                    </div>
                    <div class="layout xs12 mt-4 mb-5">
                        <div class="flex xs4">
                            <a @click.prevent="onIgnore">
                                Ignore For Today
                            </a>
                        </div>
                        <div class="flex xs4">
                            <a @click.prevent="onIgnoreForever">
                                Ignore Forever
                            </a>
                        </div>
                        <div class="flex xs4">
                            <a @click.prevent="onSkip">
                                Skip For Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </template>
        <div
            v-else
            class="completion-message">
            <h2>There's nothing left to do!  Nice work!</h2>
            <p class="mb-5">
                There's no more tasks in your current workflow so you can close out
                and check back in again tomorrow!
            </p>
            <styled-button @click="$emit('input', false)">
                CLOSE TOOL
            </styled-button>
        </div>
    </styled-slideout>
</template>

<script>
import StyledTooltip from '@/components/globals/StyledTooltip';
import StyledSelector from '@/components/globals/StyledSelector';
import DataField from '@/components/globals/DataField';
import StyledSlideout from '@/components/globals/StyledSlideout';
import Icon from '@/components/globals/Icon';
import StyledButton from '@/components/globals/StyledButton';
import Loader from '@/components/globals/Loader';
import ApiQuery from '@/api-query';
import ActionButton from '@/components/globals/ActionButton';
import { requiredRules, facebookListingUrlRules } from '@/helpers/validationRules';
import { facebookListing as facebookListingRegex } from '@/helpers/regexRules';
import moment from 'moment';
import getRegionNameFromCode from '@/helpers/getRegionNameFromCode';
import axios from 'axios';
import { mapState } from 'vuex';
import numeral from 'numeral';
import getNumberFormats from '@/helpers/numberFormats';

export default {
    name: 'MarketplacePostingTasksSlideout',
    components: {
        StyledTooltip,
        StyledSelector,
        DataField,
        ActionButton,
        StyledSlideout,
        StyledButton,
        Icon,
        Loader
    },
    props: {
        currentTaskNumber: {
            type: Number,
            required: false,
            default: 1
        },
        value: {
            type: Boolean,
            required: true,
        },
        dealerId: {
            type: Number,
            default: null
        },
        agencyId: {
            type: Number,
            default: null
        },
        operation: {
            type: String,
            default: null,
            validator(value) {
                return value === null | ['add','update','delete'].includes(value);
            }
        },
        sortBy: {
            type: String,
            default: 'created_at'
        },
        descending: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            imageCount: 20,
            numberFormats: getNumberFormats(),
            valid: false,
            loading: false,
            taskUpdateLoading: false,
            taskUpdateError: null,
            error: null,
            listingUrl: '',
            currentTask: null,
            totalTasks: null,
            newSession: true,
            meta: null,
            skipped: 0,
            completedFields: [],
            imagesLoading: false,
            imagesHeaderLoading: false,
        };
    },
    computed: {
        ...mapState({
            userToken: (state) => state.user.token
        }),
        imageCounts() {
            const options = [1, 2, 3, 4, 5, 10, 15, 20];

            return options.map(option => ({
                name: option,
                value: option,
            }));
        },
        vehicleName() {
            if (this.currentTask?.published_marketplace_listing?.listing) {
                const {
                    year,
                    make,
                    model,
                    trim,
                } = this.currentTask.published_marketplace_listing.listing;
                return `${year} ${make} ${model} ${trim}`;
            }

            return this.currentTask?.vehicle?.display_name || '';
        },
        vdpUrl() {
            return this.currentTask?.vehicle?.dealer_vehicle?.data?.[0].vdp_url || null;
        },
        vehicleLocation() {
            if (!this.currentTask?.dealer) {
                return null;
            }

            const { city, country_code, state } = this.currentTask.dealer;

            let result = city;

            const regionName = getRegionNameFromCode(country_code, state);

            if (regionName) {
                result += `, ${regionName}`;
            }

            return result;
        },
        listingDescription() {
            const publisedListing = this.currentTask?.published_marketplace_listing;

            if (!publisedListing) {
                return null;
            }

            const postedDate = moment().utc(publisedListing.created_at.date).local().format('M/D');

            const { price } = this.currentTask.published_marketplace_listing.listing;

            const formattedPrice = numeral(price).format(this.numberFormats.currency);

            return `${this.vehicleName} for ${formattedPrice} on ${postedDate}`;
        },
        facebookListingId() {
            if (!this.currentTask?.listing_url) {
                return null;
            }

            const match = this.currentTask.listing_url.match(facebookListingRegex);

            return match[1] || null;
        },
        listingUrlRules() {
            return [
                ...requiredRules,
                ...facebookListingUrlRules
            ];
        },
        taskFields() {

            if (!this.currentTask?.fields) {
                return null;
            }

            // Control the order to align with the
            // Facebook form and add additional settings
            const map = {
                vehicle_type: {
                    label: 'Vehicle Type',
                },
                images: {
                    label: 'Images',
                    valueLabel: 'Download Images',
                    handler: this.onDownloadImages.bind(this),
                    icon: 'download',
                    loading: this.imagesLoading
                },
                location: {
                    label: 'Location',
                    formatter() {
                        return this.vehicleLocation;
                    },
                    force() {
                        return (this.currentTask.operation === 'add');
                    }
                },
                year: {
                    label: 'Year',
                },
                make: {
                    label: 'Make',
                },
                model: {
                    label: 'Model',
                },
                trim: {
                    label: 'Trim',
                },
                mileage: {
                    label: 'Mileage'
                },
                price: {
                    label: 'Price',
                },
                body_style: {
                    label: 'Body Style',
                },
                exterior_color: {
                    label: 'Exterior Color',
                },
                interior_color: {
                    label: 'Interior Color',
                },
                condition: {
                    label: 'Condition',
                },
                fuel_type: {
                    label: 'Fuel Type',
                },
                transmission: {
                    label: 'Transmission',
                },
                description: {
                    label: 'Description',
                    valueLabel: 'Copy Description',
                }
            };

            const fields = [];

            for (let field in map) {

                const config = map[field];
                const fieldValue = this.currentTask.fields?.[field] || null;

                const shouldForce = (typeof config.force === 'function') ? config.force.call(this) : false;

                if (fieldValue === null && shouldForce !== true) {
                    continue;
                }

                // Call up the field's formatter, if defined, to make
                // the values friendlier
                let value = fieldValue;
                if (typeof config.formatter === 'function') {
                    value = config.formatter.call(this, fieldValue);
                }

                // Set defaults which can be overridden in config
                const valueLabel = value;
                const icon = 'copy';
                const handler = this.onCopyFieldValue;
                const loading = false;

                const complete = this.completedFields.includes(field);

                fields.push({
                    loading,
                    icon,
                    field,
                    value,
                    valueLabel,
                    complete,
                    handler,
                    ...config,
                });
            }

            return fields;
        },
        facebookPageId() {
            if (!this.currentTask) {
                return null;
            }

            return this.currentTask.dealer?.facebook_page_annotations?.data?.[0].facebook_page_id || null;
        },
        apiUrl() {
            if (this.dealerId) {
                return `/dealers/${this.dealerId}/facebook-marketplace-tasks`;
            }

            return `/agencies/${this.agencyId}/facebook-marketplace-tasks`;
        },
        heading() {
            if (!this.totalTasks) {
                return '';
            }

            return `Tasks - ${this.currentTaskNumber} of ${this.totalTasks}`;
        },
    },
    watch: {
        value(current, previous) {
            // When opening reset & reload
            if (current === true && previous === false) {
                this.reset();
                this.loadPendingTasks();
            }
        }
    },
    methods: {
        onCopyFieldValue({ value, label, field }) {
            this.copyValue(value, label);
            this.completeField(field);
        },
        copyValue(value, label) {
            const dummy = document.createElement('textarea');
            document.body.appendChild(dummy);
            dummy.value = value;
            dummy.select();
            document.execCommand('copy');
            document.body.removeChild(dummy);

            this.$flash(`${label} copied to clipboard!`, 'green');
        },
        onSkip() {
            this.skipped++;
            this.listingUrl = '';

            if (this.meta.current_page === this.meta.last_page) {
                this.currentTask = null;
            } else {
                this.nextTask(this.currentTaskNumber + 1);
                this.loadPendingTasks(this.currentTaskNumber + 1);
            }
        },
        nextTask(taskNumber) {
            this.$emit('update:current-task-number', taskNumber);
        },
        completeField(field) {
            if (!this.completedFields.includes(field)) {
                this.completedFields.push(field);
            }
        },
        async onDownloadImages({ field }, isFull = false) {
            try {
                if(isFull) {
                    this.imagesHeaderLoading = true;
                } else {
                    this.imagesLoading = true;
                }

                this.$flash('Image download started', 'green');

                const url =`${process.env.VUE_APP_VEHICLE_IMAGE_SERVICE_BASE_URL}/api/vehicles/${this.currentTask.vehicle_id}/images`;

                const response = await axios.get(url, {
                    params: {
                        format: 's3',
                        page_size: isFull ? 20 : this.imageCount
                    },
                    headers: {
                        'Authorization': `Bearer ${this.userToken}`,
                        'Accept': 'application/zip'
                    }
                });

                const link = document.createElement('a');
                link.href = response.data.file_url;
                link.setAttribute('download', `${this.currentTask.vehicle_id}-images.zip`);
                document.body.appendChild(link);
                link.click();

                if (isFull) {
                    this.completeField(field);
                }
            } catch(error) {
                console.error('Error download images', error.response || error);
                this.error = 'Error downloading images. Please try again with less images or contact support if the problem continues.';
            } finally {
                if(isFull) {
                    this.imagesHeaderLoading = false;
                } else {
                    this.imagesLoading = false;
                }
            }
        },
        async loadPendingTasks(taskToLoad) {
            try {
                this.loading = true;
                this.error = null;

                const apiQuery = new ApiQuery(this.apiUrl);
                const pageNumber = taskToLoad ? taskToLoad : this.currentTaskNumber;

                apiQuery
                    .setPageNumber(pageNumber)
                    .setPageSize(1)
                    .setSortDirection(this.descending ? 'desc' : 'asc')
                    .setSortField(this.sortBy)
                    .withRelationships(
                        'marketplace_tasks.dealer',
                        'marketplace_tasks.vehicle',
                        'marketplace_tasks.published_marketplace_listing',
                        'vehicles.dealer_vehicle',
                        'dealers.facebook_page_annotations',
                    );

                if (this.operation) {
                    apiQuery.withScope('marketplace_tasks.where', [{
                        column: 'operation',
                        value: this.operation
                    }]);
                }

                const response = await apiQuery.get();
                this.currentTask = response.data.data?.[0] || null;
                this.meta = response.data.meta;

                // Set only once since we need to cache this number
                if (this.totalTasks === null) {
                    this.totalTasks = response.data.meta.total;
                }
            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },
        async onComplete() {
            this.$refs.form.validate();

            await this.$nextTick();

            if (!this.valid) {
                return;
            }

            // Complete the task
            await this.putTaskUpdate();
        },
        async onIgnore() {
            // Begin loading
            this.loading = true;

            // Ignore for 1 day
            await this.putTaskUpdate({
                ignoreUntil: moment().add(1, 'days').startOf().format('YYYY-MM-DD')
            });
        },
        async onIgnoreForever() {
            const response = window.confirm('Are you sure you want to ignore this vehicle forever?  You won\'t be able to undo this.');
            if (response === true) {
                // Begin loading
                this.loading = true;

                // Ignore for 5 years (aka forever 😂)
                await this.putTaskUpdate({
                    ignoreUntil: moment().add(5, 'years').format('YYYY-MM-DD')
                });
            }
        },
        async putTaskUpdate(params) {
            try {

                this.taskUpdateLoading = true;
                this.taskUpdateError = null;

                const data = {
                    // Default the operation to the task
                    operation: this.currentTask.operation
                };

                // If the task is being ignored we need to handle it differently
                if (params?.ignoreUntil) {
                    data.operation = 'ignore';
                    data.ignored_until = params.ignoreUntil;
                }

                // Ensure the listing URL is included in add tasks
                if (data.operation === 'add') {
                    data.listing_url = this.listingUrl;
                }

                await this.$http.put(`/facebook-marketplace-tasks/${this.currentTask.id}`, data);

                // Reset data altered while posting
                this.listingUrl = '';
                this.completedFields = [];

                if (this.meta.current_page === this.meta.last_page) {
                    this.currentTask = null;
                } else {
                    this.nextTask(this.currentTaskNumber + 1);
                    this.loadPendingTasks();
                }

            } catch(error) {
                console.error('Error updating task:', error.response || error);
                this.taskUpdateError = 'There was an error updating the task.  Please try again or contact support';
            } finally {
                this.taskUpdateLoading = false;
            }
        },
        reset() {
            this.error = null;
            this.listingUrl = '';
            this.currentTask = null;
            this.taskUpdateError = null;
            this.totalTasks = null;
            this.meta = null;
            this.skipped = 0;
            this.completedFields = [];
            this.newSession = true;
        }
    },
};
</script>

<style lang="scss" scoped>
.posting-add-header {
    color: $blue-bg;
    font-size:20px;
}
.vin-field {
    color: $gray;
    font-size: 12px;
}
.manage-inventory-tooltip {
    display: inline-block;
}
.posting-add-title {
    &.all {
        background: $gray-lightshade;
    }
    .title {
        color: $blue-primary;
        font-size: 20px;
        font-weight: 600;
        padding-left:20px;
    }
    .desc
    {
        color: $gray-dark;
        padding-left:50px;
    }
}

.posting-add-content {
    .flex {
        flex-direction: column
    }
    .step {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: $blue-bg;
        // margin-bottom: 20px;
        color: white;

        p {
            padding: 5px;
            text-align: center;
            font-size: 21px;
            font-weight: 800;
        }
    }

    .desc-part {
        padding-left:63px;
        margin-top:20px;
        margin-bottom:20px;
    }

    .table {
        width:80%;
        margin:auto;
        color: $gray-dark;
        border-collapse: collapse;
        border: 1px solid $gray-light;
        th, td {
            padding: 15px 20px;
            &.dark-column {
                background-color: rgba($gray, 0.1);
            }
        }

        .thead-updates {
            border-bottom: 1px solid $gray-light;
            font-size:17px;
            color:#00A2EA;
        }

        th {
            text-align: left;
        }
        td {
            &:nth-child(1) {
                white-space: nowrap;
            }
            &:nth-child(2) {
                width:60%;
            }
        }
        tbody {
            tr {
                border-bottom: none;
                &.row-odd {
                    background-color: $alabaster;
                }
                &:hover {
                    background-color: $alabaster-dark;
                }
            }
        }
        .complete-icon {
            opacity: 0;
            transition: opacity 0.1s ease-in-out;
        }
        .row-complete {
            .complete-icon {
                opacity: 1;
            }
        }
    }

    .styled-field {
        width:90%;
    }
}
.completion-message {
    padding: 50px 120px;
    text-align: center;
}
</style>