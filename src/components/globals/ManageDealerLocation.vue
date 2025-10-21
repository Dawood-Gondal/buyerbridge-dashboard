<template>
    <div>
        <styled-callout
            v-if="!facebookAddressValid && facebookAddress"
            class="mb-4 mx-2">
            <h3>Invalid Targeting Address</h3>
            <p>It looks like the address you entered doesn't match what Facebook has on file.  This will prevent BuyerBridge from building ads. Would you like us to fix it for you?</p>
            <ul class="mb-4">
                <li
                    v-if="facebookAddress.street !== dealer.address.street"
                    class="data-verification">
                    <span>{{ dealer.address.street }}</span> >
                    <span>{{ facebookAddress.street }}</span>
                </li>

                <li
                    v-if="facebookAddress.city !== dealer.address.city"
                    class="data-verification">
                    <span>{{ dealer.address.city }}</span> >
                    <span>{{ facebookAddress.city }}</span>
                </li>

                <li
                    v-if="facebookAddress.postalCode !== dealer.address.postalCode"
                    class="data-verification">
                    <span>{{ dealer.address.postalCode }}</span> >
                    <span>{{ facebookAddress.postalCode }}</span>
                </li>
            </ul>
            <styled-button
                class="ml-auto"
                @click="onFixAddress">
                Yes, Fix it! 🛠️
            </styled-button>
        </styled-callout>
        <styled-callout
            v-if="facebookAddressValid"
            class="mb-4 mx-2">
            <h3>Address Validated!</h3>
            <p>The address was successfully validated with Facebook and you can now continue the onboarding process!</p>
        </styled-callout>
        <v-alert
            :value="error"
            type="error"
            transition="fade-transition"
            class="mb-3">
            <div v-html="error" />
        </v-alert>
        <div class="layout wrap mb-4">
            <manage-dealer
                ref="manageDealer"
                v-model="dealer"
                :valid.sync="addressIsValid"
                :location-only="locationOnly"
                class="flex xs12 md6 pa-2"
                @change-address="onChangeAddress" />
            <div class="flex xs12 md6 pa-2 map-wrapper">
                <map-marker-selector
                    v-model="coordinates"
                    :zoom="zoom"
                    update-center />
                <div class="map-info">
                    Drag marker or click to adjust the location
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import StyledCallout from '@/components/globals/StyledCallout';
import StyledButton from '@/components/globals/StyledButton';
import MapMarkerSelector from '@/components/globals/MapMarkerSelector';
import ManageDealer from '@/components/globals/ManageDealer';
import { get, debounce } from 'lodash';
import isEqual from 'lodash/isEqual';
import cloneDeep from 'lodash/cloneDeep';

export default {
    name: 'ManageDealerLocation',
    components: {
        MapMarkerSelector,
        StyledCallout,
        StyledButton,
        ManageDealer
    },
    props: {
        value: {
            type: Object,
            required: true,
        },
        facebookValidated: {
            type: Boolean,
            default: false
        },
        locationOnly: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            address: null,
            coordinates: null,
            dealer: null,
            place: null,
            error: null,
            zoom: 1,
            showAddressVerificationDialog: false,
            facebookLocation: null,
            submitLoading: false,
            addressIsValid: false,
            isNewOnboarding: false,
            showCompleteDialog: false,
            newAccountId: null,
        };
    },
    computed: {
        facebookAddressValid() {
            if (!this.dealer || !this.facebookAddress) {
                return false;
            }


            return (
                this.facebookAddress.street === this.dealer.address.street &&
                this.facebookAddress.city === this.dealer.address.city &&
                this.facebookAddress.postalCode === this.dealer.address.postalCode
            );
        },
        facebookAddress() {
            if (!this.facebookLocation) {
                return null;
            }

            const street = get(this.facebookLocation, 'address.formattedStreet');
            const city = get(this.facebookLocation, 'address.city');
            const postalCode = get(this.facebookLocation, 'address.postalCode');

            return  { street, city, postalCode };
        },
        formattedDealer() {

            if (!this.dealer || !this.coordinates) {
                return null;
            }

            return {
                name: this.dealer.name,
                vertical_id: this.dealer.vertical,
                site_base_url: this.dealer.website,
                phone: this.dealer.phone,
                address: this.dealer.address.street,
                city: this.dealer.address.city,
                state: this.dealer.address.administrativeArea,
                zip: this.dealer.address.postalCode,
                country_code: this.dealer.address.country,
                latitude: this.coordinates.lat,
                longitude: this.coordinates.lng
            };
        }
    },
    watch: {
        value(value) {
            this.setData(value);
        },
        formattedDealer(value) {
            this.$emit('input', value);
        },
        facebookAddressValid(value) {
            this.$emit('update:facebook-validated', value);
        }
    },
    mounted() {
        if (this.value) {
            this.setData(this.value);
        }
    },
    methods: {
        setData(value) {

            if (isEqual(this.formattedDealer, value)) {
                return;
            }

            this.coordinates = {
                lat: parseFloat(value.latitude),
                lng: parseFloat(value.longitude)
            };
            this.zoom = 15;
            this.dealer = {
                vertical: value.vertical_id,
                name: value.name,
                phone: value.phone,
                website: value.site_base_url,
                address: {
                    street: value.address,
                    city: value.city,
                    administrativeArea: value.state,
                    postalCode: value.zip,
                    country: value.country_code
                }
            };
        },
        onChangeAddress(address) {
            // Recheck Facbeook whenever the address changes
            // note that this will naturally execute when mounted
            // because of the setData in the value watcher
            if (!this.facebookAddressValid) {
                this.checkFacebookData(address);
            }
        },
        onFixAddress() {
            this.showAddressVerificationDialog = false;

            const newDealer = cloneDeep(this.dealer);

            // Update all fields
            Object.keys(this.facebookAddress).forEach(field => {
                newDealer.address[field] = this.facebookAddress[field];
            });

            this.dealer = newDealer;
        },
        checkFacebookData: debounce(async function(address) {
            try {
                this.facebookLocation = await this.$apiRepository.getFacebookLocation(address.formatted);
            } catch(error) {
                console.error(error);
                this.error = 'There was an error verifying this address on Facebook';
            }
        }, 500),
        onError(error) {
            this.error = error;
        }
    }

};
</script>

<style lang="scss" scoped>

.data-verification {
    span {
        &:first-child {
            color: $gray;
            text-decoration: line-through;
            padding-right: 5px;
        }
        &:last-child {
            padding-left: 5px;
        }
    }
}

.map-wrapper {
    margin-bottom: 40px;
}

.map-info {
    background-color: $bg-light-container;
    color: $gray;
    text-align: center;
    font-style: italic;
    padding: 10px;
}
</style>
