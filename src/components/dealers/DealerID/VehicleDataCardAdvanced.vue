<template>
    <div
        ref="wrapper"
        class="vehicle-data-wrapper">
        <activate-remote-dealer-identifier-dialog
            v-if="dealer"
            v-model="active"
            :dealer="dealer"
            :rdi-id="currentRdiId"
            :data-source-id="currentDataSourceId" />

        <add-feed-dialog
            v-if="dealer"
            v-model="addFeedActive"
            :dealer="dealer"
            :rdi-id="currentRdiId" />

        <remove-remote-dealer-identifier-dialog
            v-if="deleteRdiDialogActive"
            :dealer="dealer"
            :active="deleteRdiDialogActive"
            :rdi-id="currentRdiId"
            @close="deleteRdiDialogActive = false" />

        <process-remote-dealer-identifier-dialog
            v-if="processRdiDialogActive"
            :dealer="dealer"
            :active="processRdiDialogActive"
            :rdi-id="currentRdiId"
            @close="processRdiDialogActive = false" />

        <switch-remote-dealer-identifier-dialog
            v-if="switchRdiDialogActive"
            :dealer="dealer"
            :active="switchRdiDialogActive"
            :rdi-id="currentRdiId"
            @close="switchRdiDialogActive = false" />

        <h2 class="primary--text font-weight-regular mb-0 pl-2 pt-2">
            Vehicle Data Sources
        </h2>

        <div v-if="rdiListLoading">
            <loader />
        </div>

        <div
            v-else
            class="ma-4">
            <v-data-table
                :headers="headers"
                :items="dataSources"
                :expand="expand"
                item-key="feedProvider"
                hide-actions
                :loading="loadingView || loadingDownload">
                <template
                    #items="props">
                    <tr :class="{ 'row-expanded': props.expanded }">
                        <td class="pa-4">
                            <v-checkbox
                                v-if="(props.item.rdiSource == 'Feed' && dataSources.map(function(x) {return x.rdiId; }).indexOf(props.item.rdiId) == 0) || props.item.rdiSource == 'Website'"
                                :key="props.item.isActive"
                                v-model="props.item.isActive"
                                :label="props.item.rdiSource"
                                :value="props.item.isActive"
                                :disabled="props.item.isActive"
                                class="ma-0 mr-4 py-0"
                                @click.prevent="switchRdiDialogActive = true; currentRdiId = props.item.rdiId" />
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.feedProvider }}
                        </td>
                        <td
                            v-if="props.item.rdi == 'Unassigned' && $userHasRole(['admin', 'super_admin'])"
                            class="text-xs-center pa-4 rdi-cell">
                            <v-btn
                                type="submit"
                                depressed
                                outline
                                large
                                color="primary"
                                class="text-none font-weight-bold"
                                @click="active = true; currentRdiId = props.item.rdiId; currentDataSourceId = props.item.rdiSourceId;">
                                Activate
                            </v-btn>
                        </td>
                        <td
                            v-else-if="props.item.rdi == 'Unassigned'"
                            class="text-xs-center pa-4 rdi-cell">
                            Unassigned
                        </td>
                        <td
                            v-else
                            class="text-xs-left pa-4 rdi-cell">
                            <copy-text :value="props.item.rdi" />
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.vehiclesInFeed }}
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.vehiclesNew }}
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.vehiclesUsed }}
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.vehiclesRejected }}
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.numImages }}
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.normalized }}
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.vin_decode }}
                        </td>
                        <td class="text-xs-left pa-4">
                            {{ props.item.lastProcessed }}
                        </td>
                        <td class="text-xs-left pa-4">
                            <action-button
                                class="mx-2 text-xs-center"
                                icon="download"
                                :loading="loadingDownload"
                                @click="deleteRdiDialogActive = true; currentRdiId = props.item.rdiId" />
                        </td>
                        <td class="text-xs-left pa-4">
                            <action-button
                                class="mx-2 text-xs-center"
                                icon="download"
                                :loading="loadingDownload"
                                @click="processRdiDialogActive = true; currentRdiId = props.item.rdiId" />
                        </td>
                        <td class="text-xs-center pa-4">
                            <styled-tooltip
                                v-if="props.item.actionEnabled"
                                position="top"
                                :max-width="250">
                                <template #content>
                                    Please note that certain large data sources like Homenet &amp; vAuto can take up to a minute to process.
                                </template>
                                <action-button
                                    class="mx-2 text-xs-center"
                                    icon="download"
                                    :loading="loadingDownload"
                                    @click="onDownload(props)" />
                            </styled-tooltip>
                        </td>
                        <td class="text-xs-center pa-4">
                            <styled-tooltip
                                v-if="props.item.actionEnabled"
                                position="top"
                                :max-width="250">
                                <template #content>
                                    Please note that certain large data sources like Homenet &amp; vAuto can take up to a minute to process.
                                </template>
                                <action-button
                                    class="mx-2 text-xs-center"
                                    icon="eye"
                                    :loading="loadingView"
                                    @click="onView(props)" />
                            </styled-tooltip>
                        </td>
                    </tr>
                </template>
                <template #expand>
                    <div
                        class="outer-container"
                        :style="{'width': `${divWidth}px`}">
                        <div class="inner-container">
                            <div class="table-header">
                                <table
                                    ref="rdiTable"
                                    class="v-datatable v-table theme--light">
                                    <thead>
                                        <tr>
                                            <th
                                                v-for="(item, index) in getHeader"
                                                :key="index"
                                                class="column text-xs-left wrap-text">
                                                {{ item }}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr
                                            v-for="(item, i) in getContent"
                                            :key="i">
                                            <td
                                                v-for="(itemText, j) in item"
                                                :key="j"
                                                :class="{ 'wide-cell': (itemText.length > 50) }">
                                                <template v-if="itemText.length > 50">
                                                    <truncate-text
                                                        :value="itemText"
                                                        :characters="50" />
                                                </template>
                                                <template v-else>
                                                    {{ itemText }}
                                                </template>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </template>
            </v-data-table>
        </div>
        <v-flex shrink>
            <v-btn
                large
                depressed
                color="gray"
                class="text-none text--secondary font-weight-normal my-0"
                block
                @click="addFeedActive = true">
                <v-icon
                    color="blue"
                    class="mr-2">
                    add_circle_outline
                </v-icon>
                Add Feed
            </v-btn>
        </v-flex>
    </div>
</template>

<script>
import ActionButton from '../../globals/ActionButton';
import moment from 'moment';
import Loader from '../../globals/Loader';
import StyledTooltip from '../../globals/StyledTooltip';
import TruncateText from '../../globals/TruncateText';
import CopyText from '../../globals/CopyText';
import { url } from '../../../helpers/regexRules';
import ActivateRemoteDealerIdentifierDialog from './ActivateRemoteDealerIdentifierDialog';
import AddFeedDialog from './AddFeedDialog';
import * as CSV from 'csv-string';
import HTTP from '../../../http';
import ApiQuery from '../../../api-query';
import RemoveRemoteDealerIdentifierDialog from './RemoveRemoteDealerIdentifierDialog';
import ProcessRemoteDealerIdentifierDialog from './ProcessRemoteDealerIdentifierDialog';
import SwitchRemoteDealerIdentifierDialog from './SwitchRemoteDealerIdentifierDialog';

export default {
    components: {
        SwitchRemoteDealerIdentifierDialog,
        ProcessRemoteDealerIdentifierDialog,
        RemoveRemoteDealerIdentifierDialog,
        ActionButton,
        Loader,
        StyledTooltip,
        TruncateText,
        CopyText,
        ActivateRemoteDealerIdentifierDialog,
        AddFeedDialog
    },
    props: {
        dealer: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            expandContent: [],
            expand: false,
            divWidth: 0,
            csvIndex: {},
            headers: [
                {
                    text: 'Active',
                    align: 'left',
                    sortable: false,
                    value: 'name'
                },
                {
                    text: 'Feed Provider',
                    value: 'calories',
                    sortable: false,
                },
                {
                    text: 'RDI',
                    value: 'fat',
                    sortable: false,
                },
                {
                    text: 'Vehicles In Feed',
                    value: 'fat',
                    sortable: false,
                },
                {
                    text: 'New',
                    value: 'fat',
                    sortable: false,
                },
                {
                    text: 'Used',
                    value: 'fat',
                    sortable: false,
                },
                {
                    text: 'Rejected',
                    value: 'fat',
                    sortable: false,
                },
                {
                    text: 'Image Start #',
                    value: 'fat',
                    sortable: false,
                },
                {
                    text: 'Normalized',
                    value: 'carbs',
                    sortable: false,
                },
                {
                    text: 'VIN Decoding',
                    value: 'protein',
                    sortable: false,
                },
                {
                    text: 'Last Processed',
                    value: 'iron',
                    sortable: false,
                },
                {
                    text: 'Delete',
                    value: '',
                    sortable: false,
                    align: 'center'
                },
                {
                    text: 'Process',
                    value: '',
                    sortable: false,
                    align: 'center'
                },
                {
                    text: 'Download',
                    value: '',
                    sortable: false,
                    align: 'center'
                },
                {
                    text: 'View',
                    value: '',
                    sortable: false,
                    align: 'center'
                },
            ],
            loading: false,
            loadingView: false,
            loadingDownload: false,
            rdiListLoading: true,
            active: false,
            addFeedActive: false,
            deleteRdiDialogActive: false,
            processRdiDialogActive: false,
            switchRdiDialogActive: false,
            rdiList: [],
            loadedRdis: [],
            currentRdiId: null,
            radioGroup: null,
            dataSources: [],
        };
    },
    computed: {
        getContent() {
            return this.expandContent.filter((i, ind) => ind > 0);
        },
        getHeader() {
            return this.expandContent.find((i, ind) => ind == 0);
        },
    },
    mounted() {
        this.getRdiList();
        this.getDataSources();
        //this.startTimer();
        this.divWidth = this.$refs.wrapper.clientWidth - 50;
    },
    created() {

    },
    methods: {
        startTimer() {
            this.timer = setInterval(() => {
                this.getRdiList();
                this.getDataSources();
            }, 5000);
        },
        getDataSources() {
            (new ApiQuery('dealers/' + this.dealer.id + '/remote_dealer_identifiers'))
                .withRelationships(
                    'remote_dealer_identifiers.inventory_processes',
                    'remote_dealer_identifiers.vehicle_data_source'
                )
                .get()
                .then(response => {
                    console.log(response.data);
                    console.log(response.data.data);
                    const remoteIds = response.data.data;

                    // Retrieve active remote IDs
                    const activeRemoteIds = this.getActiveRemoteIds(remoteIds);

                    // Manipulate the return data
                    this.dataSources = remoteIds.map(remoteId => {
                        const dataSource = remoteId.vehicle_data_source;

                        let vehiclesInFeed = null;
                        let vehiclesNew = null;
                        let vehiclesUsed = null;
                        let vehiclesRejected = null;
                        let numImages = null;
                        let lastProcessed = 'Pending';

                        if (remoteId.inventory_processes != null) {
                            for (var i in remoteId.inventory_processes.data) {
                                var process = remoteId.inventory_processes.data[i];
                                if (process.process_name == 'feed-processor') {
                                    vehiclesInFeed = process.status == 'processing' ? 'PROCESSING' : process.feed;
                                    vehiclesNew = process.status == 'processing' ? 'PROCESSING' : process.buyerbridge_new;
                                    vehiclesUsed = process.status == 'processing' ? 'PROCESSING' : process.buyerbridge_used;
                                    vehiclesRejected = process.status == 'processing' ? 'PROCESSING' : process.rejected;
                                    lastProcessed = moment(window.convertFromUtcToLocalTime(process.started_at.date)).format('MM/DD/YY @ h:mma');
                                    break;
                                }
                            }
                        }

                        // Set a friendly name for the feed provider
                        let feedProviderName = 'Not Configured';
                        let rdiSource = 'Not Configured';
                        if (dataSource) {
                            feedProviderName = (dataSource.id === 65) ? 'BuyerBridge' : dataSource.name;
                            rdiSource = (dataSource.id === 65) ? 'Website' : 'Feed';
                        }
                        const rdiItem = this.rdiList.find(item => item.id === remoteId.id);

                        let httpRdi = null;
                        if (url.test(remoteId.id_string)) {
                            httpRdi = remoteId.id_string;
                        }

                        return {
                            isActive: activeRemoteIds.includes(remoteId.id),
                            rdiSource,
                            rdiSourceId: dataSource.id,
                            feedProvider: feedProviderName,
                            rdi: (remoteId.id_string === '-- temporary --' || remoteId.id_string === null) ? 'Unassigned' : remoteId.id_string,
                            vehiclesInFeed,
                            vehiclesNew,
                            vehiclesUsed,
                            vehiclesRejected,
                            numImages,
                            rdiId: remoteId.id,
                            normalized: rdiItem ? (rdiItem.skip_normalization ? 'No' : 'Yes') : '-',
                            vin_decode: rdiItem ? (rdiItem.skip_vin_decoding ? 'No' : 'Yes') : '-',
                            lastProcessed,
                            actionEnabled: (!!rdiItem && remoteId.id_string !== '-- temporary --') || !!httpRdi,
                            rdiItem,
                            httpRdi
                        };
                    });
                });
        },
        async getRdiList() {
            this.rdiListLoading = true;
            try {
                const response = await this.$apiRepository.getRDIList(this.dealer.id);
                // This is a temporary workaround until the server is fixed
                // for whatever reason the server returns an object with index keys
                // versus an array of objects for agency users
                if (response.data instanceof Object) {
                    this.rdiList = Object.keys(response.data).map(key => {
                        return response.data[key];
                    });
                } else {
                    this.rdiList = response.data;
                }

            } catch (error) {
                console.log('Error retrieving RDI list');
            } finally {
                this.rdiListLoading = false;
            }
        },
        getActiveRemoteIds(remoteIds) {
            // If there's only 1 consider it active
            if (remoteIds.length === 1) {
                return [ remoteIds[0].id ];
            }

            let primaryRemoteId = null;

            // Loop through all remoteIds to find the primary rdi ID
            remoteIds.forEach(remoteId => {
                if (remoteId.primary_rdi_id) {
                    primaryRemoteId = remoteId.primary_rdi_id;
                }
            });

            // If there's no primary remote ID the logic below won't apply
            // and the system considers all RDIs active so return an array of their IDs
            if (!primaryRemoteId) {
                return remoteIds.map(remoteId => remoteId.id);
            }

            // Find the primary remote ID object
            const primaryRemoteIdObj = remoteIds.find(remoteId => {
                return (remoteId.id === primaryRemoteId);
            });

            // If the primary hasn't been delegated to the secondary it's the primary
            if (!primaryRemoteIdObj.delegate_to_secondary_rdi) {
                return [  primaryRemoteIdObj.id ];
            }

            // Get all RDIs that aren't the primary
            const secondaryRemoteIds = remoteIds.filter(remoteId => {
                return (remoteId.id !== primaryRemoteId);
            });

            // If there's secondary RDIs return an array of the IDs
            if (secondaryRemoteIds.length) {
                return secondaryRemoteIds.map(remoteId => remoteId.id);
            }

            // This will probably never happen but just in case!
            return [];
        },

        async onView(props) {

            // If it's an HTTP RDI just open it in a new window
            if (props.item.httpRdi) {
                window.open(props.item.httpRdi, '_blank');
                return;
            }

            if (props.expanded) {
                props.expanded = false;
                return;
            }

            if (this.loadingView) {
                return;
            }

            this.loadingView = true;

            const rdiId = props.item.rdiItem.id;
            try {

                let data = this.getLoadedRdi(rdiId);

                if (!data) {
                    const csvResponse = await this.$apiRepository.getCSVResponse(this.dealer.id, rdiId);
                    data = csvResponse.data;
                    this.loadedRdis.push({ rdiId, data });
                }

                this.loadingView = false;
                if (data)  {
                    const csvArr = CSV.parse(data);
                    this.expandContent = csvArr;
                    // if (csvArr.length > 0) {
                    //     const headers = csvArr[0];

                    //     for (let idd = 0; idd < headers.length; idd++) {
                    //         const element = headers[idd];
                    //     }
                    // }
                    props.expanded = true;
                }
            } catch (error) {
                console.log(error);
                this.loadingView = false;
            }
        },

        async onDownload(props) {

            // If it's an HTTP RDI just open it in a new window
            if (props.item.httpRdi) {
                window.open(props.item.httpRdi, '_blank');
                return;
            }

            if (this.loadingDownload) {
                return;
            }

            this.loadingDownload = true;
            const rdiId = props.item.rdiItem.id;
            const csvUrl = props.item.rdiItem.url;
            const filename = csvUrl.split('/').pop();

            if (!csvUrl.includes('.csv') || !filename.includes('.csv')) {
                return;
            }

            try {

                let data = this.getLoadedRdi(rdiId);

                if (!data) {
                    const csvResponse = await this.$apiRepository.getCSVResponse(this.dealer.id, rdiId);
                    data = csvResponse.data;
                    this.loadedRdis.push({ rdiId, data });
                }

                this.loadingDownload = false;
                props.expanded = false;
                if (data)  {
                    this.$downloadFile(data, filename);
                }
            } catch (error) {
                console.log(error);
                this.loadingDownload = false;
            }
        },

        async onDelete(props) {
            try {
                const response = await (new HTTP).delete(`remote_dealer_identifiers/${props.item.rdiId}`);
                this.complete = true;
                this.$emit('complete', response.data.data);
            } catch (error) {
                console.log(error);
                this.loadingDownload = false;
            }
        },

        getLoadedRdi(rdiId) {
            const loadedRdi = this.loadedRdis.find(rdi => rdi.rdiId === rdiId);
            return loadedRdi ? loadedRdi.data : null;
        }
    }
};
</script>

<style lang="scss" scoped>

.rdi-cell {
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: 200px;
}

.inner-container table.v-table tbody tr {
    font-weight: 400;
    border-top: 1px solid #8F9EA6;
}

.btn-box {
    text-align: left;
}

.header-cell {
    text-align: left;
    height: 40px;
}
.body-cell {
    text-align: left;
}
.col {
    width:120px;
    min-width: 120px;
}
.row-expanded {
    background-color: rgba(gray, 0.1);
}
.outer-container {
    position: relative;
    margin:auto;

    .inner-container {
        max-height: 500px;
        overflow: scroll;

        table.v-table {
            thead {
                tr {
                    background-color: rgba(gray, 0.3);
                }
            }
            th {
                white-space: nowrap;
                padding: 0 15px;
            }
            tbody {
                tr {
                    font-weight: 400;
                    border-top: 1px solid rgba(#8F9EA6, 0.5);
                }
            }
        }

        td:not(.wide-cell) {
            white-space: nowrap;
        }

        td {
            padding: 15px;
            vertical-align: top;
            &.wide-cell {
                min-width: 420px;
            }
        }

    }
}
</style>

<style>
.vehicle-data-wrapper .v-datatable__expand-row {
    background-color: #fff !important;
}
</style>
