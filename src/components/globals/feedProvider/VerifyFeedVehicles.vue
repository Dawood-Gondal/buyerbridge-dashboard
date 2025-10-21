<template>
    <div>
        <vehicle
            :id="panelVehicleID"
            v-model="showPanelVehicleDetail"
            @input="showPanelVehicleDetail = false" />

        <div
            v-for="(vehicle, ind) in value"
            :key="ind"
            class="layout vehicle-container pl-4 pr-4 pb-3 mt-4">
            <div class="flex xs3 pt-3">
                <img
                    :src="getVehicleImage(vehicle)"
                    class="image-item">
            </div>
            <div class="flex xs6 vehicle-info pt-3 pl-3">
                <div class="layout">
                    <div class="flex xs5">
                        <span class="text-uppercase">Year:</span>
                        <span class="pl-2">{{ vehicle.year }}</span>
                    </div>
                    <div class="flex xs7">
                        <span class="text-uppercase">Type</span>
                        <span class="pl-2">{{ getVehicleType(vehicle) }}</span>
                    </div>
                </div>
                <div class="layout">
                    <div class="flex xs5">
                        <span class="text-uppercase">Make</span>
                        <span class="pl-2">{{ vehicle.make_name }}</span>
                    </div>
                    <div class="flex xs7">
                        <span class="text-uppercase">VIN</span>
                        <span class="pl-2">{{ vehicle.vin }}</span>
                    </div>
                </div>
                <div class="layout">
                    <div class="flex xs5">
                        <span class="text-uppercase">Model</span>
                        <span class="pl-2">{{ vehicle.model_name }}</span>
                    </div>
                    <div class="flex xs7">
                        <span class="text-uppercase">Stock</span>
                        <span class="pl-2">{{ vehicle.stock_number }}</span>
                    </div>
                </div>
                <div class="layout">
                    <div class="flex xs5">
                        <span class="text-uppercase">Trim</span>
                        <span class="pl-2">{{ vehicle.trim_name }}</span>
                    </div>
                    <div class="flex xs7">
                        <span class="text-uppercase">Price</span>
                        <span class="pl-2">{{ vehicle.price | numFormat('$0,0') }}</span>
                    </div>
                </div>
            </div>
            <div class="flex xs3 pt-5 pl-5">
                <div class="layout">
                    <div class="flex">
                        <a
                            href="#"
                            class="text-uppercase"
                            @click="showVehiclePanel(vehicle)">
                            Details
                        </a>
                    </div>
                </div>
                <div class="layout">
                    <div class="flex">
                        <a
                            v-if="vehicle.vdp_url"
                            :href="vehicle.vdp_url"
                            target="_blank">
                            VDP
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import Vehicle from '@/components/inventory/Vehicle';

export default {
    name: 'VerifyFeedVehicle',
    components: {
        Vehicle,
    },
    props: {
        value: {
            type: Array,
            required: true
        }
    },
    data() {
        return {
            panelVehicleID: null,
            showPanelVehicleDetail: false,
        };
    },
    methods: {
        getVehicleType(item) {
            switch (true) {
                case item.certified && item.used:
                    return 'Certified Pre-Owned';
                case item.used:
                    return 'Used';
                default:
                    return 'New';
            }
        },
        getVehicleImage(item) {
            const images = item.images;

            return images && images.length ? images[0] : '';
        },
        showVehiclePanel(vehicle) {
            this.panelVehicleID = vehicle.vehicle_id;
            this.showPanelVehicleDetail = true;
        },
    }
};
</script>

<style lang="scss" scoped>
.vehicle-container {
    border: 1px solid #D8D8D8;
    background: #FAFBFC;
    border-radius: 10px;

    .image-item {
        width: 98%;
        margin:auto;
    }

    .vehicle-info {
        font-size:13px;
    }
}
</style>


