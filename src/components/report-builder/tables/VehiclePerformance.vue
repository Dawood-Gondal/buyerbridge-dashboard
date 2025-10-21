<template>
    <div class="vehicle-performance">
        <table class="data-table">
            <thead>
                <tr>
                    <!-- <th /> -->
                    <th>VIN</th>
                    <th>Make</th>
                    <th>Model</th>
                    <th>Condition</th>
                    <th>Spend</th>
                    <th>
                        <span class="top">Impressions</span>
                        <span class="bottom">CPM</span>
                    </th>
                    <th>
                        <span class="top">Clicks</span>
                        <span class="bottom">CPC</span>
                    </th>
                    <th>
                        <span class="top">On-FB Leads</span>
                        <span class="bottom">CPL</span>
                    </th>
                    <th>
                        <span class="top">Off-FB Leads</span>
                        <span class="bottom">CPL</span>
                    </th>
                    <th>Days Listed</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="(vehicle,i) in vehicles"
                    :key="i"
                    class="vehicle">
                    <!-- <td class="image">
                        <img
                            class="placeholder"
                            src="/img/image-placeholder.svg">
                        <img
                            class="actual"
                            :src="vehicle.image"
                            @load="displayImage">
                    </td> -->
                    <td>
                        <a :href="`${brand.app_url}/dealers/${dealer.id}/inventory/${vehicle.vehicle_id}`">{{ vehicle.vin }}</a>
                    </td>
                    <td>{{ vehicle.make_name || '--' }}</td>
                    <td>{{ vehicle.model_name || '--' }}</td>
                    <td>{{ getVehicleCondition(vehicle) }}</td>
                    <td>{{ vehicle.spend.formatted }}</td>
                    <td>
                        <span class="top">{{ vehicle.impressions.formatted }}</span>
                        <span class="bottom">{{ vehicle.cpm.formatted }}</span>
                    </td>
                    <td>
                        <span class="top">{{ vehicle.clicks.formatted }}</span>
                        <span class="bottom">{{ vehicle.cost_per_click.formatted }}</span>
                    </td>
                    <td>
                        <span class="top">{{ vehicle.on_site_leads.formatted }}</span>
                        <span class="bottom">{{ vehicle.cost_per_on_site_lead.formatted }}</span>
                    </td>
                    <td>
                        <span class="top">{{ vehicle.website_leads.formatted }}</span>
                        <span class="bottom">{{ vehicle.cost_per_website_lead.formatted }}</span>
                    </td>
                    <td>{{ vehicle.days_listed }} Days</td>
                    <td>{{ vehicle.deleted_at ? 'Sold' : 'For Sale' }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
export default {
    name: 'VehiclePerformance',
    props: {
        vehicles: {
            type: Array,
            required: true
        },
        brand: {
            type: Object,
            required: true
        },
        dealer: {
            type: Object,
            required: true
        }
    },
    methods: {
        getVehicleCondition(vehicle) {
            return vehicle.certified ? 'CPO' : vehicle.used ? 'Used' : 'New';
        },
        displayImage(event) {
            let img = event.target;
            let parent = img.closest('.image');
            parent.classList.add('loaded');
        }
    }
};
</script>

<style lang="scss" scoped>
.data-table {
    border-collapse: collapse;
    width: 100%;

    .image {
        padding: 2px 30px;
        img {
            width: auto;
            height: 48px;
            border: 1px solid $gray;
        }
        .actual {
            display: none;
        }

        &.loaded {
            .placeholder {
                display: none;
            }
            .actual {
                display: inline;
            }
        }
    }
    th {
        text-align: left;
        font-size: 10px;
        font-weight: 400;
    }
    th,
    td {
        padding: 5px;
        text-align: center;
        .top,
        .bottom {
            float: right;
            clear: right;
            margin: 0;
            padding: 5px 0;
            text-align: right;
            line-height: 1;
            white-space: nowrap;
        }
        .top {
            border-bottom: 1px solid $gray-light;
        }
    }
    tbody {
        tr {
            font-size: 12px;
            white-space: nowrap;
            &:nth-of-type(2n-1) {
                background: $white;
            }
        }
    }
}

</style>