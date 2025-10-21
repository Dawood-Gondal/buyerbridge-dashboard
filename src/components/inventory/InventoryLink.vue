<template>
    <div>
        <router-link
            v-if="linkType == 'router'"
            :to="{
                name: 'inventory-id',
                params: {
                    dealer_id: currentDealerId,
                    id: item.id
                }
            }">
            {{ item.id }}
        </router-link>
        <a
            v-else-if="linkType == 'link' && getVDPUrl()"
            :href="getVDPUrl()"
            target="_blank">
            view
        </a>
        <span v-else>
            -
        </span>
    </div>
</template>

<script>
import { mapState } from 'vuex';
import { get } from 'lodash';

export default {
    name: 'InventoryLink',
    props: {
        item: {
            type: Object,
            required: true
        },
        linkType: {
            type: String,
            required: true
        }
    },
    computed: {
        ...mapState({
            currentDealerId: (state) => state.dealer.currentDealerId,
        }),
    },
    methods: {
        getVDPUrl() {
            return get(this.item, 'dealer_vehicle.data[0].vdp_url', null);
        },
    }
};
</script>>