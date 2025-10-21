<template>
    <v-layout class="initial-request gray-icons justify-center">
        <v-dialog
            v-model="dialog.active"
            persistent
            width="500"
            class="text-xs-center">
            <v-card
                :color="dialog.color"
                :dark="dialog.darkTheme">
                <v-card-title
                    v-if="dialog.headingText"
                    class="d-block gray-dark-bg headline text-xs-center"
                    primary-title>
                    {{ dialog.headingText }}
                </v-card-title>
                <v-card-text class="text-xs-center py-5">
                    <v-progress-circular
                        v-if="dialog.loading"
                        size="50"
                        :width="7"
                        class="mb-4"
                        indeterminate />
                    <div
                        class="subheading"
                        v-html="dialog.text" />
                </v-card-text>

                <v-divider v-if="dialog.confirmText" />

                <v-card-actions v-if="dialog.confirmText">
                    <v-spacer />
                    <v-btn
                        flat
                        @click="dialog.active = false">
                        {{ dialog.confirmText }}
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <div class="initial-request-container">
            <v-card class="wrap-content">
                <v-toolbar
                    color="white"
                    class="pb-4">
                    <v-toolbar-title class="light-blue--text">
                        Onboard Dealer
                    </v-toolbar-title>
                </v-toolbar>
                <v-card-text class="ma-0 pa-0">
                    <styled-callout class="layout align-center mb-4 mx-4">
                        <div class="flex shrink mr-4">
                            <status-icon
                                value="error"
                                size="25" />
                        </div>
                        <div class="flex">
                            <h3>New Onboarding Notice!</h3>
                            <p style="font-size: 13px;">
                                This form is only still available to select resellers
                                and will be depcrated in the near future.  We enource
                                you to migrate to  our new onboarding system as soon
                                as possible.
                                <a
                                    target="_blank"
                                    href="https://support.buyerbridge.com/knowledge/how-to-use-the-onboarding-2.0-system-step-by-step-guide">
                                    For more information check out our walk-through here</a>.
                            </p>
                        </div>
                        <div class="flex grow text-xs-center ml-4 mr-3">
                            <styled-button
                                :to="{ name: 'account-new' }"
                                outline>
                                USE NEW ONBOARDING
                            </styled-button>
                        </div>
                    </styled-callout>


                    <v-form
                        ref="form"
                        v-model="valid"
                        class="onboarding-container indented-form-inputs"
                        autocomplete="off">
                        <v-container class="text-xs-center headline font-weight-regular py-5 px-5 mb-5 gray-light-bg">
                            Select Your Product
                            <v-radio-group
                                v-model="productId"
                                class="product-radio-group"
                                :rules="radioRules"
                                fill-height
                                row>
                                <v-flex md4>
                                    <div class="mx-2 pa-4 full-height gray-dark-bg">
                                        <div>
                                            <v-radio
                                                label="Marketplace"
                                                :value="10"
                                                class="radio-bg-white"
                                                required />
                                            <p>Syndicate all pre-owned inventory to Facebook Marketplace every 24 hours and drive more sales opportunities through Facebook Messenger.</p>
                                        </div>
                                    </div>
                                </v-flex>
                                <v-flex md4>
                                    <div class="mx-2 pa-4 full-height gray-dark-bg">
                                        <div>
                                            <v-radio
                                                label="Pro"
                                                :value="12"
                                                class="radio-bg-white" />
                                            <p>Transform your pre-owned inventory feed into Facebook &amp; Instagram Ads served to local shoppers. Includes syndication to Facebook Marketplace, In-Market Shopper targeting, and dynamic retargeting with the power of VIN Lead Ads to convert low hanging fruit into CRM leads.</p>
                                        </div>
                                    </div>
                                </v-flex>
                                <v-flex md4>
                                    <div class="mx-2 pa-4 full-height gray-dark-bg product-container">
                                        <v-chip
                                            color="primary"
                                            class="product-callout"
                                            small
                                            outline>
                                            New
                                        </v-chip>
                                        <v-radio
                                            label="Ultimate"
                                            :value="13"
                                            class="radio-bg-white" />
                                        <p>Enjoy all PRO features <em>plus</em> new vehicle inventory ads, inventory segmentation by body style, and Collection ad formats.</p>
                                    </div>
                                </v-flex>
                            </v-radio-group>
                        </v-container>


                        <div v-if="productId">
                            <!-- Dealership Info Start -->
                            <v-container class="py-5 pb-0">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Dealership Info
                                        </h2>
                                        <p>Enter the information for the dealership this order is being created for. Note that the address used here will be used for targeting in assoicated ad campaigns.</p>

                                        <v-autocomplete
                                            v-if="agencies.length"
                                            v-model="selectedAgencyId"
                                            :rules="requiredRules"
                                            :items="agencies"
                                            item-text="name"
                                            item-value="id"
                                            label="Agency"
                                            class="py-3 my-0"
                                            required />

                                        <v-text-field
                                            v-model.trim="dealershipName"
                                            label="Dealership Name"
                                            :rules="[...requiredRules, ...dealershipNameRules]"
                                            class="py-3 my-0"
                                            required />

                                        <v-select
                                            v-model="dealershipCountry"
                                            :rules="requiredRules"
                                            :items="countries"
                                            item-text="name"
                                            item-value="abbreviation"
                                            label="Country"
                                            class="py-3 my-0"
                                            required />

                                        <template v-if="dealershipCountry">
                                            <v-text-field
                                                ref="phoneField"
                                                v-model.trim="dealershipPhoneNumber"
                                                label="Dealership Phone Number"
                                                :rules="[...requiredRules, ...phoneRules]"
                                                :hint="`Enter phone number as ${phoneFormats}`"
                                                return-masked-value
                                                :mask="(dealershipCountry == 'US') ? '###-###-####' : ''"
                                                class="py-3 my-0"
                                                required />

                                            <!-- <v-text-field
                                                v-if="dealershipCountry == 'US'"
                                                v-model.trim="desiredTwilioAreaCode"
                                                :rules="areaCodeRules"
                                                label="Desired Call Tracking Area Code (Optional)"
                                                class="py-3 my-0"
                                                hint="Enter the area code you prefer to use for automatically generated call tracking numbers"
                                                persistent-hint /> -->

                                            <v-text-field
                                                ref="addressField"
                                                v-model.trim="dealershipAddress"
                                                :label="addressLabel"
                                                :rules="[...requiredRules, ...dealershipAddressRules]"
                                                class="py-3 my-0"
                                                required />

                                            <v-autocomplete
                                                ref="administrativeAreaField"
                                                v-model="dealershipState"
                                                :label="administrativeAreaLabel"
                                                :rules="requiredRules"
                                                :items="administrativeAreas"
                                                item-text="name"
                                                item-value="value"
                                                :disabled="dealershipCountry === ''"
                                                no-data-text="No matching state found..."
                                                class="py-3 my-0"
                                                required />

                                            <v-text-field
                                                ref="localityField"
                                                v-model.trim="dealershipCity"
                                                :label="localityLabel"
                                                :rules="[...localityRules]"
                                                class="py-3 my-0"
                                                required />

                                            <v-text-field
                                                ref="postalField"
                                                v-model.trim="dealershipZip"
                                                :label="postalLabel"
                                                :rules="[...requiredRules, ...postalRules]"
                                                class="py-3 my-0"
                                                required />
                                        </template>
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Dealership Info End -->

                            <!-- Dealership Map Start -->
                            <!-- <v-container class="pt-0 px-0 pb-2">
                                <loader v-if="loadingMap" />
                                <template v-else-if="coordinates || geocodingError">
                                    <p
                                        v-if="geocodingError"
                                        class="text-xs-center px-5 text--red">
                                        We couldn't identify a location for this dealer's address.  Please select their location using the map below or verify that the address above is accurate.
                                    </p>
                                    <p
                                        v-else
                                        class="text-xs-center px-5">
                                        Please verify the dealer's location below.  If it's incorrect, move the marker by dragging it or clicking a position on the map.
                                    </p>
                                    <map-marker-selector
                                        v-model="coordinates"
                                        :zoom="17"
                                        :center="mapCenter"
                                        :style="{ 'min-height': '400px' }" />
                                </template>
                            </v-container> -->
                            <!-- Dealership Map End -->

                            <!-- Call Tracking Start -->
                            <v-container
                                v-if="$isAdProduct(productId) && ['US', 'CA'].includes(dealershipCountry)"
                                class="py-5 gray-light-bg">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Call Tracking (optional)
                                        </h2>
                                        <p>Call tracking allows you to provision numbers for this dealer's Facebook Ads and Marketplace listings.  We will only display these numbers when they can be attributed to BuyerBridge and will forward calls to the dealership number above while tracking them in the "Leads" section of the dashboard to gauge success.</p>

                                        <v-switch
                                            v-model="enableCallTracking"
                                            label="Enable Call Tracking"
                                            color="light-blue"
                                            class="justify-center pt-5 pb-3 my-0" />
                                    </v-flex>
                                    <v-flex
                                        v-if="enableCallTracking"
                                        xs10>
                                        <v-layout class="row mt-3">
                                            <v-flex class="xs12 md5 text-xs-left">
                                                <call-tracking-number
                                                    v-model="marketplacePhoneTrackingAreaCode"
                                                    title="MarketPlace"
                                                    :country="dealershipCountry"
                                                    @update="updateCallTracking($event, 'marketplace')" />
                                            </v-flex>
                                            <v-flex class="xs12 md5 offset-md2 text-xs-left">
                                                <call-tracking-number
                                                    v-model="advertisingPhoneTrackingAreaCode"
                                                    title="Advertising"
                                                    :country="dealershipCountry"
                                                    @update="updateCallTracking($event, 'facebook_ads')" />
                                            </v-flex>
                                        </v-layout>
                                        <v-layout class="row mt-5 blacklist-numbers">
                                            <v-flex class="xs12 text-xs-left">
                                                <div v-if="dealershipCountry">
                                                    <h3>Blacklist Numbers</h3>
                                                    <p>Enter any numbers that shouldn't be replaced on the dealer's website (e.g. for numbers with specific routing)</p>
                                                    <v-layout
                                                        v-for="(line, index) in lines"
                                                        :key="index"
                                                        class="row justify-center">
                                                        <v-flex class="xs6">
                                                            <v-text-field
                                                                ref="blacklistNumbers"
                                                                v-model.trim="line.number"
                                                                label="Phone Number"
                                                                :rules="phoneRules"
                                                                class="py-3 my-0" />
                                                        </v-flex>

                                                        <v-flex class="xs6">
                                                            <v-btn
                                                                v-if="lines.length > 1"
                                                                class="mx-2"
                                                                color="primary"
                                                                fab
                                                                dark
                                                                small
                                                                @click="removeLine(index)">
                                                                <v-icon dark>
                                                                    mdi-minus
                                                                </v-icon>
                                                            </v-btn>
                                                            <v-btn
                                                                v-if="(index + 1 === lines.length) && checkBlacklistNumber(index)"
                                                                class="mx-2"
                                                                color="primary"
                                                                fab
                                                                dark
                                                                small
                                                                @click="addLine">
                                                                <v-icon dark>
                                                                    mdi-plus
                                                                </v-icon>
                                                            </v-btn>
                                                        </v-flex>
                                                    </v-layout>
                                                </div>
                                            </v-flex>
                                        </v-layout>
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Call Tracking End -->

                            <!-- Feed Provider Start -->
                            <v-container class="py-5">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Feed Provider
                                        </h2>
                                        <p>This setting controls where inventory is pulled from and is <strong>required to begin any campaign</strong>. If you don't know this information it can be added later.</p>

                                        <v-autocomplete
                                            v-model="selectedFeedProviderId"
                                            :rules="requiredRules"
                                            :items="feedProviders"
                                            item-text="name"
                                            item-value="id"
                                            label="Feed Provider"
                                            class="py-3 my-0"
                                            hint="If you know your feed provider but don't see it listed select Provider Not Listed at the end of the page."
                                            persistent-hint
                                            required />
                                    </v-flex>

                                    <!--Dealership info confirm-->
                                    <!--<v-container grid-list-xs class="px-5 py-4 mx-4 subheading" v-if="selectedFeedProviderName && selectedFeedProviderId !== '0'">
                                        <div class="pb-4 px-5 font-weight-600">{{selectedFeedProviderName}}'s Info:</div>
                                        <v-layout row justify-space-around align-center class="px-2">
                                            <v-flex xs3 class="text-xs-left">
                                                <div class="pb-2 gray-light-text body-2">Support</div>
                                                <div>1-954-569-5594</div>
                                            </v-flex>
                                            <v-flex xs3 class="text-xs-left">
                                                <div class="pb-2 gray-light-text body-2">Email</div>
                                                <div style="word-wrap: break-word;">feeds@DealerInspire.com</div>
                                            </v-flex>
                                            <v-flex xs3 class="text-xs-left">
                                                <div class="pb-2 gray-light-text body-2">Turnaround estimate</div>
                                                <div>2 Days</div>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout row class="py-4 px-5 font-weight-regular">
                                            <v-flex xs8 class="ma-0">
                                                <v-checkbox label="Aenean lacinia bibendum nulla sed consectetur. Maecenas sed diam eget risus varius blandit sit amet non magna." v-model="dealershipInfoConfirm" on-icon="check_circle" off-icon="panorama_fish_eye" color="light-blue accent-3" required></v-checkbox>
                                            </v-flex>
                                        </v-layout>
                                    </v-container>-->


                                    <v-flex
                                        v-if="selectedFeedProviderId == 0"
                                        class="xs10 px-5">
                                        <v-text-field
                                            v-model.trim="feedProviderName"
                                            :rules="[...requiredRules, ...nameRules]"
                                            label="Feed Provider Name"
                                            class="py-3 my-0"
                                            required />

                                        <v-text-field
                                            v-model.trim="feedProviderPhone"
                                            :rules="phoneRules"
                                            label="Feed Provider Phone (Optional)"
                                            hint="Enter phone number as 555-555-5555"
                                            class="py-3 my-0" />

                                        <v-text-field
                                            v-model.trim="feedProviderEmail"
                                            :rules="emailRules"
                                            label="Feed Provider Email (Optional)"
                                            class="py-3 my-0" />

                                        <v-textarea
                                            v-model.trim="feedProviderComments"
                                            label="Feed Provider Comments (Optional)"
                                            class="py-3 my-0" />
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Feed Provider End -->

                            <!-- RDI String Start -->
                            <v-container
                                v-if="selectedFeedProviderId"
                                class="py-5">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            RDI String
                                        </h2>
                                        <p>This setting allows you to input the dealer identifier string or file name from the feed provider. If you don't know the string for the dealer then just leave this unselected.</p>

                                        <v-switch
                                            v-model="addRdiString"
                                            label="Add RDI String"
                                            color="light-blue"
                                            class="justify-center pt-5 pb-3 my-0" />
                                    </v-flex>
                                    <v-flex
                                        v-if="addRdiString"
                                        xs10>
                                        <v-autocomplete
                                            v-model="rdiType"
                                            label="RDI Type"
                                            :rules="requiredRules"
                                            :items="rdiTypes"
                                            item-text="name"
                                            item-value="id"
                                            class="py-3 my-0"
                                            required />

                                        <v-text-field
                                            v-model.trim="idString"
                                            :label="(rdiType === 1) ? 'ID String' : 'Filename'"
                                            :rules="requiredRules"
                                            class="py-3 my-0"
                                            :hint="(rdiType === 1) ? 'Enter the ID of the dealer within the dealer column of the CSV' : 'Enter the CSV\'s filename'"
                                            persistent-hint
                                            required />
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- RDI String End -->

                            <!-- Marketplace Opt Out Start -->
                            <v-container
                                v-if="$isAdProduct(productId)"
                                class="py-5">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Marketplace
                                        </h2>
                                        <p>Facebook Marketplace syndication is included in our Pro and Ultimate packages but you can choose whether to automatically activate this feature.</p>
                                        <p>Do you want BuyerBridge to automatically syndicate this dealer's inventory to Facebook Marketplace?</p>
                                        <v-radio-group
                                            v-model="facebookMarketplaceOptOut"
                                            class="justify-space-around align-center"
                                            row>
                                            <v-radio
                                                label="Yes"
                                                :value="false"
                                                class="radio-bg-white" />

                                            <v-radio
                                                label="No"
                                                :value="true"
                                                class="radio-bg-white" />
                                        </v-radio-group>
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Marketplace Opt Out End -->

                            <!-- Account Contact Start -->
                            <v-container class="py-5 gray-light-bg">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Account Contact
                                        </h2>
                                        <p>Add the contact you want to associate to this order. <strong>This contact will receive email communications related to access (Facebook page, etc.)</strong> and, in the future, can login to the dashboard to view reports.</p>
                                        <!-- @todo need to resolve issue where once a user is assigned
                                             to a dealer that overrides any other scoping so an agency user
                                             can't see the agency's dealer.  For now, we'll just prevent this
                                             from happening by disabling the feature in onboarding -->
                                        <v-layout class="align-center row px-3 py-2 gray-dark-bg">
                                            <v-flex class="xs7 pa-0 my-0">
                                                If you know the user is already in the system select “Existing User” and choose them.
                                            </v-flex>
                                            <v-flex class="offset-xs1 xs4 pa-0 my-0">
                                                <v-switch
                                                    v-model="existingUser"
                                                    label="Existing User"
                                                    color="light-blue"
                                                    class="justify-center" />
                                            </v-flex>
                                        </v-layout>
                                    </v-flex>
                                </v-layout>
                                <v-layout
                                    v-if="existingUser"
                                    class="row justify-center pt-2">
                                    <v-flex xs10>
                                        <v-autocomplete
                                            v-model="selectedUser"
                                            :rules="requiredRules"
                                            :items="users"
                                            item-text="name"
                                            label="User"
                                            return-object
                                            light
                                            required />
                                    </v-flex>
                                </v-layout>
                                <v-layout
                                    v-if="!existingUser"
                                    class="row wrap justify-center pt-2">
                                    <v-flex xs10>
                                        <v-text-field
                                            v-model.trim="name"
                                            :rules="[...requiredRules, ...nameRules]"
                                            label="Name"
                                            class="py-3 my-0"
                                            required />

                                        <v-text-field
                                            v-model.trim="email"
                                            label="E-mail"
                                            :rules="[...requiredRules, ...emailRules]"
                                            class="py-3 my-0"
                                            required />
                                        <v-text-field
                                            v-model.trim="contactNumber"
                                            label="Contact Number (Optional)"
                                            :rules="phoneRules"
                                            hint="Enter phone number as 555-555-5555"
                                            class="py-3 my-0" />
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!--<v-layout class="ma-0 bg-light-grey-2">
                                <v-flex>
                                    <div class="title font-weight-bold py-3 text-xs-center">
                                        <i class="v-icon material-icons light-blue&#45;&#45;text text&#45;&#45;accent-3">add_circle_outline</i>
                                        Add User
                                    </div>
                                </v-flex>
                            </v-layout>-->
                            <!-- Account Contact End -->


                            <!--  Website Start -->
                            <v-container class="py-5">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Website Info
                                        </h2>
                                        <p>Add the dealer’s website URL and the website provider/ platform managing the site. Note that selecting unsupported providers can delay onboarding up to 1 week.</p>
                                        <v-text-field
                                            v-model.trim="websiteUrl"
                                            label="Website Url"
                                            :rules="[...requiredRules, ...urlRules]"
                                            hint="Enter website URL as https://www.website.com"
                                            class="py-3 my-0"
                                            required />

                                        <v-autocomplete
                                            v-model="selectedSiteProviderId"
                                            :rules="requiredRules"
                                            :items="siteProviders"
                                            item-text="name"
                                            item-value="id"
                                            label="Website Provider"
                                            class="py-3 my-0"
                                            required />
                                    </v-flex>

                                    <!--Website info confirm-->
                                    <!--<v-container grid-list-xs class="px-5 py-4 mx-4 subheading" v-if="selectedSiteProviderName && selectedSiteProviderId !== '0'">
                                        <div class="pb-4 px-5 font-weight-600">{{selectedSiteProviderName}}'s Info:</div>
                                        <v-layout row justify-space-around align-center class="px-2">
                                            <v-flex xs3 class="text-xs-left">
                                                <div class="pb-2 gray-light-text body-2">Support</div>
                                                <div>1-954-569-5594</div>
                                            </v-flex>
                                            <v-flex xs3 class="text-xs-left">
                                                <div class="pb-2 gray-light-text body-2">Email</div>
                                                <div style="word-wrap: break-word;">feeds@DealerInspire.com</div>
                                            </v-flex>
                                            <v-flex xs3 class="text-xs-left">
                                                <div class="pb-2 gray-light-text body-2">Turnaround estimate</div>
                                                <div>2 Days</div>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout row class="py-4 px-5 font-weight-regular">
                                            <v-flex xs8 class="ma-0">
                                                <v-checkbox label="Aenean lacinia bibendum nulla sed consectetur. Maecenas sed diam eget risus varius blandit sit amet non magna." v-model="dealershipInfoConfirm" on-icon="check_circle" off-icon="panorama_fish_eye" color="light-blue accent-3" required></v-checkbox>
                                            </v-flex>
                                        </v-layout>
                                    </v-container>-->


                                    <v-flex
                                        v-if="selectedSiteProviderId == 0"
                                        class="xs10 px-5">
                                        <v-text-field
                                            v-model.trim="siteProviderName"
                                            :rules="[...requiredRules, ...nameRules]"
                                            label="Website Provider Name"
                                            class="py-3 my-0"
                                            required />

                                        <v-text-field
                                            v-model.trim="siteProviderPhone"
                                            :rules="phoneRules"
                                            label="Website Provider Phone (Optional)"
                                            hint="Enter phone number as 555-555-5555"
                                            class="py-3 my-0" />

                                        <v-text-field
                                            v-model.trim="siteProviderEmail"
                                            :rules="emailRules"
                                            label="Website Provider Email (Optional)"

                                            class="py-3 my-0" />

                                        <v-textarea
                                            v-model.trim="siteProviderComments"
                                            label="Website Provider Comments (Optional)"
                                            class="py-3 my-0" />
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Website End -->

                            <!-- Lead Destinations Start -->
                            <v-container
                                v-if="$isAdProduct(productId)"
                                class="py-5 gray-light-bg">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Lead Destination
                                        </h2>
                                        <p>This setting controls where BuyerBridge will send leads collected in Facebook.   If you know the lead destination email and desired format add it below.  If you don’t know this information leave the toggle switch off and it can be added during onboarding later.</p>

                                        <v-switch
                                            v-model="addLeadDestination"
                                            label="Add Lead Destination"
                                            color="light-blue"
                                            class="justify-center pt-5 pb-3 my-0" />
                                    </v-flex>
                                    <v-flex
                                        v-if="addLeadDestination"
                                        xs10>
                                        <v-text-field
                                            v-model.trim="leadDestinationEmail"
                                            label="Email"
                                            :rules="[...requiredRules, ...emailRules]"
                                            class="py-3 my-0"
                                            required />

                                        <v-radio-group
                                            v-model="leadSenderType"
                                            :rules="radioRules"
                                            class="row justify-center align-center">
                                            <v-radio
                                                color="light-blue accent-3"
                                                label="XML"
                                                value="xml" />

                                            <v-radio
                                                color="light-blue accent-3"
                                                label="Plain Text"
                                                value="text" />
                                        </v-radio-group>
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Lead Destination End -->



                            <!-- Facebook Page Start -->
                            <v-container class="py-5">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Facebook Page Access
                                        </h2>
                                        <p>Having access to the dealer's Facebook page is a critical first step to advertising and listing vehicles on Facebook Marketplace.  If you know the dealer's page has already been added to your Business Manger you  can select it below.  Otherwise, we can start with a new page.</p>

                                        <h3 class="subheading">
                                            Has the page been added to your Business Manager?
                                        </h3>
                                        <v-radio-group
                                            v-model="facebookPageStatus"
                                            :rules="radioRules"
                                            class="justify-space-around align-center"
                                            row
                                            required>
                                            <v-radio
                                                label="Yes, let me select it"
                                                value="existing"
                                                class="radio-bg-white" />

                                            <v-radio
                                                label="No, it needs to be added"
                                                value="new"
                                                class="radio-bg-white" />
                                        </v-radio-group>
                                    </v-flex>
                                    <v-flex
                                        v-if="facebookPageStatus == 'new'"
                                        class="xs10 mb-5">
                                        <p class="mt-3 mb-5 text-xs-center subheading">
                                            Enter the Dealer’s Facebook page as
                                            <br>
                                            https://www.facebook.com/page-name-here/
                                        </p>

                                        <v-text-field
                                            v-model.trim="facebookPageUrl"
                                            label="Enter the Dealer’s Facebook page URL here"
                                            :rules="[...requiredRules, ...facebookUrlRules]"
                                            hint="Upon submission we will initiate the access request and send an email notification to account contact from above.  The BuyerBridge system cannot interact with Facebook until page access is accepted by a page admin."
                                            persistent-hint
                                            required />
                                    </v-flex>
                                    <v-flex
                                        v-if="facebookPageStatus == 'existing'"
                                        class="xs10 mb-5">
                                        <v-autocomplete
                                            v-model.trim="selectedFacebookPage"
                                            :items="facebookPages"
                                            :rules="requiredRules"
                                            :loading="loadingFacebookPages"
                                            item-text="name"
                                            item-value="id"
                                            label="Facebook Page"
                                            no-data-text="No pages found in Business Manager"
                                            light
                                            required />
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Facebook Page End -->


                            <!-- Facebook Ad Account Start -->
                            <v-container
                                v-if="$isAdProduct(productId)"
                                class="py-5 gray-light-bg">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Facebook Ad Account
                                        </h2>
                                        <p>All advertising products require access to a Facebook Ad account with a valid billing method setup.  If the ad account exists under your business manger you can select it below.  If not we will make one for you.</p>

                                        <h3 class="subheading">
                                            Ad Account
                                        </h3>

                                        <v-radio-group
                                            v-model="adAccountStatus"
                                            :rules="radioRules"
                                            class="justify-space-around align-center"
                                            row>
                                            <v-radio
                                                v-for="item in adAccountStatusOptions"
                                                :key="item.id"
                                                :label="item.name"
                                                :value="item.id"
                                                class="radio-bg-white" />
                                        </v-radio-group>

                                        <v-autocomplete
                                            v-if="adAccountStatus === 'existing'"
                                            v-model="selectedAdAccount"
                                            :rules="requiredRules"
                                            :items="adAccounts"
                                            :loading="loadingAdAccounts"
                                            item-text="name"
                                            item-value="id"
                                            label="Select ad account"
                                            light
                                            required />

                                        <v-divider />

                                        <h3 class="subheading mt-4">
                                            Budget
                                        </h3>
                                        <v-layout row>
                                            <v-flex class="xs6 text-center">
                                                <v-radio-group
                                                    v-model="budgetType"
                                                    :rules="radioRules"
                                                    class="justify-space-around align-center">
                                                    <v-radio
                                                        v-for="item in budgetTypeOptions"
                                                        :key="item.id"
                                                        :label="item.name"
                                                        :value="item.id"
                                                        class="radio-bg-white" />
                                                </v-radio-group>
                                            </v-flex>
                                            <v-flex
                                                v-if="budgetType == 'monthly'"
                                                xs6>
                                                <v-text-field
                                                    v-if="adAccountStatus"
                                                    v-model.trim="monthlyAdBudget"
                                                    :rules="[...requiredRules, ...currencyRules, ...adBudgetRules]"
                                                    label="Monthly Ad Budget"
                                                    prefix="$"
                                                    class="py-3 my-0"
                                                    hint="Enter the confirmed monthly budget for ad spend on Facebook."
                                                    persistent-hint
                                                    required />
                                            </v-flex>
                                            <v-flex
                                                v-if="budgetType == 'daily'"
                                                xs3>
                                                <v-text-field
                                                    v-if="adAccountStatus"
                                                    v-model.trim="dailyAdBudget"
                                                    :rules="[...requiredRules, ...currencyRules, ...adBudgetRules]"
                                                    label="Daily Ad Budget"
                                                    prefix="$"
                                                    class="py-3 my-0"
                                                    hint="Enter the confirmed daily budget for ad spend on Facebook."
                                                    persistent-hint
                                                    required />
                                            </v-flex>
                                            <v-flex
                                                v-if="budgetType == 'daily'"
                                                class="xs3 text-xs-center">
                                                <p>Estimated Monthly Spend</p>
                                                <p>
                                                    <span class="title font-weight-bold">
                                                        ${{ dailyAdBudget * 30 }}
                                                    </span>
                                                </p>
                                            </v-flex>
                                        </v-layout>

                                        <v-divider />

                                        <h3 class="subheading mt-4 mb-3">
                                            Budget Allocation
                                        </h3>

                                        <h3
                                            class="subheading mb-2 mt-4">
                                            Traffic/Leads
                                        </h3>
                                        <v-layout
                                            row
                                            class="mb-4">
                                            <v-flex xs12>
                                                <p>Adjust how much of the budget goes to leads vs traffic. We have found the optimal budget allocation is <b>80% traffic and 20% leads</b>.</p>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            row>
                                            <v-flex xs12>
                                                <v-slider
                                                    v-model="trafficLeadsSlider"
                                                    class="tick-text-gray"
                                                    thumb-label="always"
                                                    step="10"
                                                    ticks="always"
                                                    :tick-labels="trafficLeadsSliderSettings.tickLabels"
                                                    :track-color="trafficLeadsSliderSettings.trackColor"
                                                    :color="trafficLeadsSliderSettings.color"
                                                    :label="trafficLeadsSliderSettings.label"
                                                    :thumb-color="trafficLeadsSliderSettings.thumbColor"
                                                    :thumb-size="trafficLeadsSliderSettings.thumbSize"
                                                    tick-size="3">
                                                    <template #thumb-label>
                                                        <span>
                                                            {{ trafficLeadsSlider }}/{{ 100 - trafficLeadsSlider }}
                                                        </span>
                                                    </template>
                                                </v-slider>
                                            </v-flex>
                                        </v-layout>

                                        <v-layout
                                            class="row text-xs-center">
                                            <v-flex class="xs6 justify-center">
                                                <v-layout row>
                                                    <v-flex xs12>
                                                        <span class="headline light-blue--text font-weight-bold">
                                                            ${{ trafficAllocation }}
                                                        </span>
                                                    </v-flex>
                                                </v-layout>
                                                <v-layout row>
                                                    <v-flex xs12>
                                                        <p>Traffic</p>
                                                    </v-flex>
                                                </v-layout>
                                            </v-flex>
                                            <v-flex class="xs6 justify-center">
                                                <v-layout row>
                                                    <v-flex xs12>
                                                        <span class="headline green--text text--lighten-1 font-weight-bold">
                                                            ${{ leadsAllocation }}
                                                        </span>
                                                    </v-flex>
                                                </v-layout>
                                                <v-layout row>
                                                    <v-flex xs12>
                                                        <p>Leads</p>
                                                    </v-flex>
                                                </v-layout>
                                            </v-flex>
                                        </v-layout>

                                        <template v-if="productId == 13">
                                            <h3
                                                v-if="true"
                                                class="subheading mb-2 mt-5">
                                                Traffic Budget for New/Used
                                            </h3>
                                            <v-layout
                                                row
                                                class="mb-4">
                                                <v-flex xs12>
                                                    <p>Adjust how much of the traffic budget, ${{ trafficAllocation }} goes to new and used cars. We have found the optimal budget allocation is <b>40% new and 60% used</b>.</p>
                                                </v-flex>
                                            </v-layout>
                                            <v-layout>
                                                <v-flex xs12>
                                                    <v-flex
                                                        xs12
                                                        class="text-center mb-5">
                                                        <span class="text-center headline light-blue--text font-weight-bold">
                                                            ${{ trafficAllocation }}
                                                        </span>
                                                        <p>Traffic Budget</p>
                                                    </v-flex>
                                                </v-flex>
                                            </v-layout>
                                            <v-layout
                                                v-if="true"
                                                row>
                                                <v-flex xs12>
                                                    <v-slider
                                                        v-model="newUsedSlider"
                                                        class="tick-text-gray"
                                                        thumb-label="always"
                                                        step="10"
                                                        ticks="always"
                                                        :rules="newUsedSliderSettings.rules"
                                                        :tick-labels="newUsedSliderSettings.tickLabels"
                                                        :track-color="newUsedSliderSettings.trackColor"
                                                        :color="newUsedSliderSettings.color"
                                                        :label="newUsedSliderSettings.label"
                                                        :thumb-color="newUsedSliderSettings.thumbColor"
                                                        :thumb-size="newUsedSliderSettings.thumbSize"
                                                        tick-size="3">
                                                        <template #thumb-label>
                                                            <span>
                                                                {{ newUsedSlider }}/{{ 100 - newUsedSlider }}
                                                            </span>
                                                        </template>
                                                    </v-slider>
                                                </v-flex>
                                            </v-layout>
                                            <v-layout
                                                class="row text-xs-center">
                                                <v-flex class="xs6 justify-center">
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <span class="headline blue--text text--lighten-1 font-weight-bold">
                                                                ${{ newAllocation }}
                                                            </span>
                                                        </v-flex>
                                                    </v-layout>
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <p class="blue-primary">
                                                                New
                                                            </p>
                                                            <template v-if="newUsedSliderSettings.rules.length && newUsedSliderSettings.rules[1] != true">
                                                                <p class="red--text">
                                                                    More new car budget needed
                                                                    <v-tooltip bottom>
                                                                        <template #activator="{ on }">
                                                                            <v-icon
                                                                                class="pl-2"
                                                                                small
                                                                                v-on="on">
                                                                                mdi-help-circle
                                                                            </v-icon>
                                                                        </template>
                                                                        <span>Facebook needs a minimum budget of $1.00 per ad set per day.<br>Ultimate has 8 new car ad sets, so more budget is needed for new cars.</span>
                                                                    </v-tooltip>
                                                                </p>
                                                            </template>
                                                        </v-flex>
                                                    </v-layout>
                                                </v-flex>
                                                <v-flex class="xs6 justify-center">
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <span class="headline primary--text font-weight-bold">
                                                                ${{ usedAllocation }}
                                                            </span>
                                                        </v-flex>
                                                    </v-layout>
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <p>Used</p>
                                                            <template v-if="newUsedSliderSettings.rules.length && newUsedSliderSettings.rules[0] != true">
                                                                <p class="red--text">
                                                                    More used car budget needed
                                                                    <v-tooltip bottom>
                                                                        <template #activator="{ on }">
                                                                            <v-icon
                                                                                class="pl-2"
                                                                                small
                                                                                v-on="on">
                                                                                mdi-help-circle
                                                                            </v-icon>
                                                                        </template>
                                                                        <span>Facebook needs a minimum budget of $1.00 per ad set per day.<br>Ultimate has 8 used car ad sets, so more budget is needed for used cars.</span>
                                                                    </v-tooltip>
                                                                </p>
                                                            </template>
                                                            <template v-else>
                                                                <p>&nbsp;</p>
                                                            </template>
                                                        </v-flex>
                                                    </v-layout>
                                                </v-flex>
                                            </v-layout>
                                        </template>

                                        <h3 class="subheading mb-3 mt-5">
                                            Proposed Start Date
                                        </h3>
                                        <v-layout row>
                                            <v-flex xs12>
                                                <p>Select the start date for the ads to start running.</p>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout class="row mt-3">
                                            <v-flex xs4>
                                                <v-layout row>
                                                    <v-flex xs12>
                                                        <v-menu
                                                            ref="startDateMenu"
                                                            v-model="startDateMenu"
                                                            lazy
                                                            :close-on-content-click="false"
                                                            transition="scale-transition"
                                                            :return-value.sync="startDate"
                                                            class="custom-select">
                                                            <v-autocomplete
                                                                slot="activator"
                                                                label="Select Date"
                                                                :placeholder="startDate"
                                                                light
                                                                color="grey lighten-2"
                                                                readonly />
                                                            <v-date-picker
                                                                v-model="startDate"
                                                                :min="today"
                                                                :light="true"
                                                                @input="$refs.startDateMenu.save(startDate)" />
                                                        </v-menu>
                                                    </v-flex>
                                                </v-layout>
                                                <v-layout
                                                    v-if="budgetType == 'monthly'"
                                                    row>
                                                    <v-flex xs12>
                                                        <v-switch
                                                            v-model="accelerateInitialMonth"
                                                            color="light-blue"
                                                            class="justify-center pt-5 pb-3 my-0">
                                                            <template #label>
                                                                Accelerate initial month
                                                                <v-tooltip bottom>
                                                                    <template #activator="{ on }">
                                                                        <v-icon
                                                                            class="pl-2"
                                                                            small
                                                                            v-on="on">
                                                                            mdi-help-circle
                                                                        </v-icon>
                                                                    </template>
                                                                    <span>
                                                                        Use all of the budget for the <br>month (${{ monthlyAdBudget }}) by the end of the month.</span>
                                                                </v-tooltip>
                                                            </template>
                                                        </v-switch>
                                                    </v-flex>
                                                </v-layout>
                                            </v-flex>
                                            <template v-if="accelerateInitialMonth && budgetType == 'monthly'">
                                                <v-flex class="xs4 text-xs-center">
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <p class="mr-5 ml-5">
                                                                Days left from the month of your start date
                                                            </p>
                                                        </v-flex>
                                                    </v-layout>
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <span class="title font-weight-bold">
                                                                {{ daysToMonthEnd }}
                                                            </span>
                                                        </v-flex>
                                                    </v-layout>
                                                </v-flex>
                                                <v-flex class="xs4 text-xs-center">
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <p class="mr-5 ml-5">
                                                                Projected daily spend until the next month
                                                            </p>
                                                        </v-flex>
                                                    </v-layout>
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <span class="title font-weight-bold">$ {{ (monthlyAdBudget/daysToMonthEnd).toFixed(2) }}</span>
                                                        </v-flex>
                                                    </v-layout>
                                                </v-flex>
                                            </template>
                                            <template v-if="!accelerateInitialMonth && budgetType == 'monthly'">
                                                <v-flex class="xs4 text-xs-center">
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <p class="mr-5 ml-5">
                                                                Days left from the month of your start date
                                                            </p>
                                                        </v-flex>
                                                    </v-layout>
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <span class="title font-weight-bold">{{ daysToMonthEnd }}</span>
                                                        </v-flex>
                                                    </v-layout>
                                                </v-flex>
                                                <v-flex class="xs4 text-xs-center">
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <p class="mr-5 ml-5">
                                                                Projected daily spend until the next month
                                                            </p>
                                                        </v-flex>
                                                    </v-layout>
                                                    <v-layout row>
                                                        <v-flex xs12>
                                                            <span class="title font-weight-bold">$ {{ ((monthlyAdBudget * (daysToMonthEnd/daysInMonth)) / daysToMonthEnd).toFixed(2) }}</span>
                                                        </v-flex>
                                                    </v-layout>
                                                </v-flex>
                                            </template>
                                        </v-layout>
                                    </v-flex>
                                </v-layout>
                            </v-container>
                            <!-- Facebook Ad Account End -->

                            <v-container
                                v-if="$isAdProduct(productId)"
                                class="py-5">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <h2 class="pb-3 headline">
                                            Targeting
                                        </h2>
                                        <p>All advertising products require access to a Facebook Ad account with a valid billing method setup.  If the ad account exists under your business manger you can select it below.  If not we will make one for you.</p>

                                        <v-flex
                                            v-if="adAccountStatus !== null && adAccountStatus !== 'later'"
                                            xs10>
                                            <v-switch
                                                v-if="adAccountStatus"
                                                v-model="existingPixel"
                                                label="Use existing pixel"
                                                color="light-blue" />

                                            <v-autocomplete
                                                v-if="existingPixel"
                                                v-model="selectedPixel"
                                                :rules="requiredRules"
                                                :items="pixels"
                                                :loading="loadingPixels"
                                                item-text="name"
                                                item-value="id"
                                                label="Select pixel"
                                                required />

                                            <v-select
                                                v-if="adAccountStatus"
                                                v-model.trim="targetingRadius"
                                                :items="targetingRadiusOptions"
                                                item-text="name"
                                                item-value="id"
                                                :rules="requiredRules"
                                                label="Select targeting Radius"
                                                class="py-3 my-0"
                                                hint="Enter the targeting radius in miles from the dealership address above that you would like to target potential customers within."
                                                persistent-hint
                                                required />

                                            <v-select
                                                v-if="userHasAgency"
                                                v-model="paymentMethod"
                                                label="Payment Method"
                                                :items="paymentMethods"
                                                :rules="requiredRules"
                                                item-text="name"
                                                item-value="id"
                                                class="py-3 my-0"
                                                hint="Select whether the ad spend should be billed directly to the dealer or to the agency."
                                                persistent-hint
                                                required />
                                        </v-flex>
                                    </v-flex>
                                </v-layout>
                            </v-container>


                            <!-- Administrative Info Start -->
                            <v-container class="py-5 gray-light-bg">
                                <v-layout class="row wrap justify-center px-0">
                                    <v-flex xs10>
                                        <v-text-field
                                            v-model.trim="otherComments"
                                            label="Other Comments (Optional)"
                                            class="py-3 my-0" />
                                    </v-flex>
                                </v-layout>
                            </v-container>

                            <v-layout class="py-5 ma-0 form-button gray-light-bg row wrap justify-center align-center">
                                <v-flex class="md3 sm4 xs12 text-xs-center">
                                    <v-btn
                                        :disabled="!productId"
                                        class="blue-btn"
                                        flat
                                        large
                                        @click="submit()">
                                        Submit
                                    </v-btn>
                                </v-flex>
                            </v-layout>
                            <!-- Administrative Info End -->
                        </div>
                    </v-form>
                </v-card-text>
            </v-card>
        </div>
    </v-layout>
</template>

<script>
import ApiRepository from '../../api-repository';
import HTTP from '../../http';
import countryAreas from '../../helpers/countries';
import range from 'lodash/range';
import disableAutofill from '../../mixins/disable-autofill';
import validationRules from '../../helpers/validationRules';
import StyledCallout from '../globals/StyledCallout';
import StyledButton from '../globals/StyledButton';
import StatusIcon from '../globals/StatusIcon';
import moment from 'moment';
import debounce from 'debounce';
import CallTrackingNumber from '../globals/CallTrackingNumber';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

export default {
    title: 'Onboard Dealer',
    components: {
        CallTrackingNumber,
        StyledCallout,
        StyledButton,
        StatusIcon
    },
    mixins: [
        disableAutofill,
        //googleMapsApi
    ],
    data() {
        return {
            requiredRules: validationRules.requiredRules,
            nameRules: validationRules.nameRules,
            emailRules: validationRules.emailRules,
            dealershipNameRules: validationRules.dealershipNameRules,
            dealershipAddressRules: validationRules.dealershipAddressRules,
            urlRules: validationRules.urlRules,
            facebookUrlRules: validationRules.facebookUrlRules,
            adBudgetRules: validationRules.adBudgetRules,
            radioRules: validationRules.radioRules,
            localityRules: [],
            postalRules: [],
            phoneRules: [],
            areaCodeRules: [],
            currencyRules: [],
            rdiTypes: [
                {
                    name: 'CSV ID String',
                    id: 1
                },
                {
                    name: 'CSV Filename',
                    id: 2
                },
            ],
            productId: null,
            valid: false,
            coordinates: null,
            mapCenter: null,
            geocodingError: false,
            googleMapsApiInit: false,
            loadingMap: false,
            existingUser: false,
            existingPixel: false,
            existingPage: false,
            name: '',
            email: '',
            contactNumber: '',
            dealershipName: '',
            dealershipAddress: '',
            dealershipCity: '',
            dealershipState: '',
            dealershipZip: '',
            dealershipCountry: '',
            dealershipPhoneNumber: '',
            // desiredTwilioAreaCode: '',
            addressLabel: '',
            phoneFormats: '',
            administrativeAreaLabel: '',
            localityLabel: '',
            postalLabel: '',
            websiteUrl: '',
            facebookPageUrl: '',
            siteProviders: [],
            selectedSiteProviderId: null,
            feedProviders: [],
            selectedFeedProviderId: null,
            agencies: [],
            selectedAgencyId: null,
            users: [],
            selectedUser: null,
            loadingFeedProviders: true,
            loadingSiteProviders: true,
            loadingAgencies: true,
            loadingUsers: false,
            otherComments: '',
            siteProviderName: '',
            siteProviderPhone: '',
            siteProviderEmail: '',
            siteProviderComments: '',
            facebookPageStatus : null,
            feedProviderName: '',
            feedProviderPhone: '',
            feedProviderEmail: '',
            feedProviderComments: '',
            facebookMarketplaceOptOut: false,
            adAccounts: [],
            selectedAdAccount: null,
            loadingAdAccounts: false,
            pixels: [],
            products: [],
            selectedPixel: null,
            loadingPixels: false,
            facebookPages: [],
            selectedFacebookPage: null,
            budgetType: 'monthly',
            loadingFacebookPages: false,
            notInList: false,
            addRdiString: false,
            addFeedProvider: false,
            idString: '',
            rdiType: 1,
            addLeadDestination: false,

            enableCallTracking: false,
            advertisingPhoneNumber: '',
            marketplacePhoneNumber: '',
            lines: [],
            blockRemoval: true,

            leadsEnabled: true,
            leadSenderType: 'xml',
            leadDestinationEmail: '',
            countries: [],
            administrativeAreas: [],
            paymentMethod: null,
            paymentMethods: [{
                name: 'Agency',
                id: 'agency'
            },
                {
                    name: 'Dealership',
                    id: 'dealership'
                }],
            adAccountStatus: 'new',
            adAccountStatusOptions: [
                {
                    name: 'New',
                    id: 'new'
                },
                {
                    name: 'Existing',
                    id: 'existing',
                },
            ],
            budgetTypeOptions: [
                {
                    name: 'Monthly',
                    id: 'monthly'
                },
                {
                    name: 'Daily',
                    id: 'daily',
                }
            ],
            dailyAdBudget: 0,
            monthlyAdBudget: 0,
            trafficLeadsSlider: 80,
            trafficLeadsSliderSettings: {
                color: 'light-blue',
                trackColor: 'green lighten-1',
                thumbColor: '#8f9ea6',
                thumbSize: '45',
                tickLabels: ['', '', '', '', '', '', '', '', '80/20 Optimal', '', '']
            },
            newUsedSlider: 40,
            newUsedSliderSettings: {
                color: 'blue lighten-1',
                trackColor: 'primary',
                thumbColor: '#8f9ea6',
                thumbSize: '45',
                tickLabels: ['', '', '', '', '40/60 Optimal', '', '', '', '', '', ''],
                rules: []
            },
            startDate: moment().format('YYYY-MM-DD'),
            startDateMenu: null,
            accelerateInitialMonth: false,
            targetingRadius: 10,
            dialog : {
                darkTheme: false,
                active: false,
                color: 'primary',
                loading: false,
                text: '',
                confirmText: 'Close',
                headingText: '',
            },
            marketplacePhoneTrackingAreaCode: '',
            advertisingPhoneTrackingAreaCode: '',
        };
    },
    computed: {
        userHasAgency() {
            if (window.userHasAgency()) {
                return true;
            }

            return !! this.selectedAgencyId;
        },
        targetingRadiusOptions() {
            // Use lodash range to generate series incremented by 5
            return range(15,55,5).map(distance => {
                return {
                    name: `${distance} miles`,
                    id: distance
                };
            });
        },
        daysToMonthEnd() {
            return (Math.abs(moment(this.startDate).diff(moment(this.startDate).endOf('month'), 'days')) + 1);
        },
        daysInMonth() {
            return moment(this.startDate).daysInMonth();
        },
        today() {
            return moment().format('YYYY-MM-DD');
        },
        userHasRole: window.userHasRole,
        /**
         * Additional wrapper to watch the address string
         * this exists so we know exactly when the string
         * is updated to display the loading indicator
         */
        addressStringWatcher() {
            return this.addressString;
        },
        addressString() {

            if (!this.dealershipCountry) {
                return null;
            }

            // Ensure all necessary values are set
            if (!this.dealershipAddress ||
                !this.dealershipCity ||
                !this.dealershipState ||
                !this.dealershipZip ||
                !this.dealershipCountry) {
                return null;
            }

            // Check for validity
            if (!this.$refs.addressField.valid ||
                !this.$refs.localityField.valid ||
                !this.$refs.administrativeAreaField.valid ||
                !this.$refs.postalField.valid) {
                return null;
            }

            // Concatenate address into geocodable string
            return [
                this.dealershipAddress,
                this.dealershipCity,
                this.dealershipState,
                this.dealershipZip
            ].join(' ');
        },
        trafficAllocation() {
            return ((this.trafficLeadsSlider * .01) * (this.budgetType == 'monthly' ? this.monthlyAdBudget : this.dailyAdBudget * 30)).toFixed(0) || 0;
        },
        leadsAllocation() {
            return (((100 - this.trafficLeadsSlider) * .01) * (this.budgetType == 'monthly' ? this.monthlyAdBudget : this.dailyAdBudget * 30)).toFixed(0) || 0;
        },
        newAllocation() {
            return ((this.newUsedSlider * .01) * this.trafficAllocation).toFixed(0) || 0;
        },
        usedAllocation() {
            return (((100 - this.newUsedSlider) * .01) * this.trafficAllocation).toFixed(0) || 0;
        },
        allocationPerAdSetUsedCar() {
            //Calculate the used allocation divided by (8) the number of ad sets for ultimate
            //times (30) the number of days in a month
            return (this.usedAllocation / (8 * 30)).toFixed(2) || 0;
        },
        allocationPerAdSetNewCar() {
            //Calculate the new allocation divided by (8) the number of ad sets for ultimate
            //times (30) the number of days in a month
            return (this.newAllocation / (8 * 30)).toFixed(2) || 0;
        }
    },
    watch: {
        allocationPerAdSetUsedCar() {
            this.newUsedSliderSettings.rules = [
                //Make sure the per ad set allocation does not go below 1 dollar a day (the Facebook set minimum)
                this.allocationPerAdSetUsedCar >= 1 || ' ',
                this.allocationPerAdSetNewCar >= 1 || ' '
            ];
        },

        lines() {
            this.blockRemoval = this.lines.length <= 1;
        },

        existingUser() {
            if (this.existingUser) {
                this.loadingUsers = true;

                this.$apiRepository
                    .getUsers()
                    .then(response => {
                        this.users = response.data.data;
                        this.loadingUsers = false;
                    });
            } else {
                this.users = [];
                this.loadingUsers = false;
            }
        },
        selectedAgencyId() {
            if (this.$isAdProduct(this.productId)) {
                this.loadingAdAccounts = true;

                var id = (window.userHasAgency()?window.getUserAgencyId():this.selectedAgencyId);

                this.$apiRepository
                    .getAgencyAdAccounts(id)
                    .then(response => {
                        this.adAccounts = response.data.data;
                        this.loadingAdAccounts = false;
                    });
            }

            if (this.$isAdProduct(this.productId)) {
                this.loadingPixels = true;

                this.$apiRepository
                    .getAgencyPixels(id)
                    .then(response => {
                        this.pixels = response.data.data;
                        this.loadingPixels = false;
                    });
            }

            this.loadingFacebookPages = true;

            this.$apiRepository
                .getAgencyPages(this.selectedAgencyId)
                .then(response => {
                    this.facebookPages = response.data.data;
                    this.loadingFacebookPages = false;
                });
        },
        adAccountStatus() {

            if (
                (this.$isAdProduct(this.productId))
                && this.adAccounts.length == 0
            ) {
                this.loadingAdAccounts = true;

                const id = (window.userHasAgency()?window.getUserAgencyId():this.selectedAgencyId);

                if (id != null) {
                    this.$apiRepository
                        .getAgencyAdAccounts(id)
                        .then(response => {
                            this.adAccounts = response.data.data;
                            this.loadingAdAccounts = false;
                        });
                }
            }
        },
        existingPixel() {
            if (
                (this.$isAdProduct(this.productId))
                && this.pixels.length == 0
            ) {
                this.loadingPixels = true;

                var id = (window.userHasAgency()?window.getUserAgencyId():this.selectedAgencyId);

                if (id != null) {
                    this.$apiRepository
                        .getAgencyPixels(id)
                        .then(response => {
                            this.pixels = response.data.data;
                            this.loadingPixels = false;
                        });
                }
            }
        },
        dealershipCountry() {
            if (!this.dealershipCountry) {
                return;
            }

            const country = countryAreas.find(item => item.abbreviation === this.dealershipCountry);
            this.administrativeAreas = country.areas.map(area => {

                let name = area.name;
                // Append the abbreviation if it's set
                if (area.abbreviation) {
                    name += ` (${area.abbreviation})`;
                }

                return {
                    name,
                    value: area.abbreviation || area.name
                };
            });

            // Enure we're using the appropriate rules for input
            this.phoneRules = validationRules.phoneRules(this.dealershipCountry);
            this.areaCodeRules = validationRules.areaCodeRules(this.dealershipCountry);
            this.localityRules = validationRules.localityRules(this.dealershipCountry);
            this.postalRules = validationRules.postalRules(this.dealershipCountry);
            this.currencyRules = validationRules.currencyRules(this.dealershipCountry);

            // Ensure labels are translated correctly
            this.addressLabel = country.translations.address;
            this.administrativeAreaLabel = country.translations.administrativeArea;
            this.localityLabel = country.translations.locality;
            this.postalLabel = country.translations.postal;
            this.phoneFormats = country.translations.phoneFormats;
        },
        addressString: debounce(function(value) {
            // If there's no value  and the API isn't initialized
            // there's nothing to do
            if (!value || !this.geocoder) {
                return;
            }
            // Call the geocoding function
            //this.geoCodeAddressAndSetData();
        }, 1000),
        addressStringWatcher(newAddress, oldAddress) {
            // If the address isn't set or nothing has been changed
            // there's nothing to do
            if (!newAddress && (newAddress === oldAddress)) {
                return;
            }

            //this.loadingMap = true;
        },
        dealershipPhoneNumber() {
            this.setDefaultAreaCodes();
        }
    },
    created() {

        this.$apiRepository = new ApiRepository();

        this.$gmapApiPromiseLazy().then(() => {
            // eslint-disable-next-line
            this.geocoder = new google.maps.Geocoder();
            this.googleMapsApiInit = true;
        });

        this.countries = countryAreas.map(area => {
            return {
                name: area.name,
                abbreviation: area.abbreviation
            };
        });
    },
    mounted() {
        this.addLine();

        this.$apiRepository
            .getProducts()
            .then(response => {
                this.products = response.data.data;
                this.loadingProducts = false;
            });

        this.$apiRepository
            .getSiteProviders()
            .then(response => {
                this.siteProviders = response.data.data;
                this.siteProviders.push({
                    'id': '0',
                    'name': '-- Provider Not Listed --'
                });
                this.loadingSiteProviders = false;
            });

        this.$apiRepository
            .getFeedProviders()
            .then(response => {
                this.feedProviders = response.data.data;
                this.feedProviders.push({
                    'id': '0',
                    'name': '-- Provider Not Listed --'
                });
                let self = this;
                this.feedProviders.forEach(function(provider, i) {
                    if (provider.id == 65 || provider.id == 60) {
                        self.feedProviders.splice(i, 1);
                    }
                });
                this.loadingFeedProviders = false;
            });

        if (window.userHasAgency()) {
            this.loadingFacebookPages = true;
            this.$apiRepository
                .getAgencyPages(window.getUserAgencyId())
                .then(response => {
                    this.facebookPages = response.data.data;
                    this.loadingFacebookPages = false;
                });
        }

        if (window.userHasRole(['admin', 'super_admin'])) {
            this.$apiRepository
                .getAgenciesNoRoot()
                .then(response => {
                    this.agencies = response.data.data;
                    this.loadingAgencies = false;
                });
        }
    },
    methods: {
        checkBlacklistNumber(index) {
            if (this.$refs.blacklistNumbers && this.$refs.blacklistNumbers[index]) {
                return this.$refs.blacklistNumbers[index].valid;
            }
            return false;
        },
        checkBlacklistNumbers() {
            if (this.$refs.blacklistNumbers && this.$refs.blacklistNumbers.length > 0) {
                let invalid = this.$refs.blacklistNumbers.filter(it => {
                    it.validate();
                    return !it.valid;
                });

                if (invalid.length > 0) {
                    return false;
                }
            }

            return true;
        },

        addLine() {
            if (!this.checkBlacklistNumbers()) return;
            let checkEmptyLines = this.lines.filter(line => line.number === '');
            if (checkEmptyLines.length >= 1 && this.lines.length > 0) return;
            this.lines.push({
                number: '',
            });
        },
        removeLine(lineId) {
            if (!this.blockRemoval) this.lines.splice(lineId, 1);
        },
        updateCallTracking(value, type) {
            if (type === 'marketplace') {
                this.marketplacePhoneNumber = value;
            } else {
                this.advertisingPhoneNumber = value;
            }
        },
        async geoCodeAddressAndSetData() {
            try {
                this.geocodingError = false;
                const coordinates = await this.geoCodeAddress();
                this.mapCenter = this.coordinates = coordinates;
            } catch(error) {
                // eslint-disable-next-line no-console
                console.error('Geocoding error:', error);
                this.geocodingError = true;
            } finally {
                // Since the watchedAddressString
                this.loadingMap = false;
            }
        },
        geoCodeAddress() {
            return new Promise((resolve, reject) => {
                const params = {
                    address: this.addressString,
                    region: this.dealershipCountry.toLowerCase()
                };

                this.geocoder.geocode(params, (results, status) => {
                    if (status !== 'OK') {
                        return reject('Geocoding unsuccessful');
                    }
                    // Update the center and coordinates once geocoding is complete
                    resolve({
                        lat: results[0].geometry.location.lat(),
                        lng: results[0].geometry.location.lng()
                    });
                });
            });
        },
        // getProductById (id) {
        //     return this.products.find(item => item.id === id);
        // },
        loadDialog(settings) {

            this.dialog = Object.assign(
                this.dialog,
                { active: true },
                settings
            );
        },
        closeDialog() {
            this.dialog.active = false;
        },
        submit() {
            this.$refs.form.validate();

            if (!this.valid) {
                // @todo Get rid of this workaround
                // No obvious callbacks exist to determine when vue has rendered the errors
                // This will check for the error in the DOM until it's found then will scroll to it
                // Without this the error will not be in the DOM immediately and will error
                const errorChecker = setInterval(() => {
                    const firstError = document.querySelector('.error--text');
                    if (!firstError) {
                        return;
                    }
                    this.$vuetify.goTo(firstError, { offset: 50 });
                    clearInterval(errorChecker);
                }, 20);
                return;
            }

            this.loadDialog({
                darkTheme: true,
                color: 'primary',
                loading: true,
                headingText: null,
                text: 'Your submission is processing...',
                confirmText: null,
            });

            let newSiteProvider = (this.selectedSiteProviderId == 0);
            let newFeedProvider = (this.selectedFeedProviderId == 0);

            let budgetAllocations = null;

            if(this.productId === 13) {
                budgetAllocations = [
                    {
                        'campaign': 'inventory_new',
                        'allocation': this.newAllocation
                    },
                    {
                        'campaign': 'inventory_used',
                        'allocation': this.usedAllocation
                    },
                    {
                        'campaign': 'lead_ads',
                        'allocation': this.leadsAllocation
                    }
                ];
            }

            if(this.productId === 12) {
                budgetAllocations = [
                    {
                        'campaign': 'inventory_used',
                        'allocation': this.trafficAllocation
                    },
                    {
                        'campaign': 'lead_ads',
                        'allocation': this.leadsAllocation
                    }
                ];
            }

            let callTrackingPayload = {
                'phone_numbers' : [],
                'blacklisted_numbers': [],
            };

            if (this.marketplacePhoneNumber !== '' ) {
                callTrackingPayload['phone_numbers'].push({
                    'number': this.marketplacePhoneNumber,
                    'assignment': 'marketplace'
                });
            }

            if (this.advertisingPhoneNumber !== '') {
                callTrackingPayload['phone_numbers'].push({
                    'number': this.advertisingPhoneNumber,
                    'assignment': 'facebook_ads'
                });
            }

            if (this.lines.length > 0) {
                if(!this.checkBlacklistNumbers()) return;

                let blacklistedNumbers = [];
                for(let t = 0; t < this.lines.length; t++) {
                    const p_number = this.lines[t].number;
                    if (p_number != '')
                        blacklistedNumbers.push(p_number);
                }

                callTrackingPayload['blacklisted_numbers'] = blacklistedNumbers;
            }
            // console.log(callTrackingPayload)

            new HTTP()
                .post('/dealers/onboarding/setup-dealer', {
                    name: ((this.existingUser)?'':this.name),
                    email: ((this.existingUser)?this.selectedUser.email:this.email),
                    contactNumber: ((this.existingUser)?'':this.contactNumber),
                    dealershipName: this.dealershipName,
                    dealershipAddress: this.dealershipAddress,
                    dealershipCity: this.dealershipCity,
                    dealershipState: this.dealershipState,
                    dealershipZip: this.dealershipZip,
                    dealershipCountry: this.dealershipCountry,
                    dealershipPhoneNumber: this.dealershipPhoneNumber,
                    // desiredTwilioAreaCode: this.desiredTwilioAreaCode,
                    feedProviderId: this.selectedFeedProviderId,
                    facebookMarketplaceOptOut: this.facebookMarketplaceOptOut,
                    callTrackingPayload,
                    agencyId: (window.userHasAgency()? window.getUserAgencyId() : this.selectedAgencyId),
                    websiteUrl: this.websiteUrl,
                    siteProviderId: this.selectedSiteProviderId,
                    facebookPageUrl: (this.facebookPageStatus === 'new') ? this.facebookPageUrl : null,
                    hasTagManager: (this.$isAdProduct(this.productId)),
                    otherComments: this.otherComments,
                    siteProviderName: (newSiteProvider? this.siteProviderName : null),
                    siteProviderPhone: (newSiteProvider? this.siteProviderPhone : null),
                    siteProviderEmail: (newSiteProvider? this.siteProviderEmail : null),
                    siteProviderComments: (newSiteProvider? this.siteProviderComments : null),
                    feedProviderName: (newFeedProvider? this.feedProviderName : null),
                    feedProviderPhone: (newFeedProvider? this.feedProviderPhone : null),
                    feedProviderEmail: (newFeedProvider? this.feedProviderEmail : null),
                    feedProviderComments: (newFeedProvider? this.feedProviderComments : null),
                    pixelId: ((this.$isAdProduct(this.productId))? this.selectedPixel : null),
                    pageId: (this.facebookPageStatus === 'existing') ? this.selectedFacebookPage : null,
                    productId: this.productId,
                    newFeedProvider,
                    rdiIdString: (this.addRdiString? this.idString : null),
                    rdiType: (this.addRdiString? this.rdiType : null),
                    leadSenderType: (this.addLeadDestination? this.leadSenderType : null),
                    leadDestinationEmail: (this.addLeadDestination? this.leadDestinationEmail : null),
                    adAccountStatus: this.adAccountStatus,
                    adAccountId: ((this.$isAdProduct(this.productId))? this.selectedAdAccount : null),
                    adBudget: this.$isAdProduct(this.productId) ? (this.budgetType == 'daily' ? this.dailyAdBudget : this.monthlyAdBudget) : null,
                    targetingRadius: this.$isAdProduct(this.productId) ? this.targetingRadius : null,
                    paymentMethod: this.paymentMethod,
                    startDate: this.startDate,
                    accelerateInitialMonth: this.accelerateInitialMonth,
                    budgetType: this.budgetType,
                    budgetAllocations
                })
                .then(() => {
                    this.loadDialog({
                        darkTheme: false,
                        loading: false,
                        color: 'white',
                        headingText: 'Submission Complete!',
                        text: 'Your submission is processing.  Processing may take several days depending on our ability to gain access dependent resources like the Dealer\'s Facebook page.  Check the <a href="/onboarding-status">Onboarding Status</a> report for updates.',
                        confirmText: 'Close'
                    });
                    this.clearForm();
                })
                .catch(e => {

                    let errorMsg = 'There was an error with your submission.  Please <a href="mailto:support@buyerbridge.io">contact support</a> for further assistance.';
                    if (e.response.data.error && e.response.data.error.messages) {
                        errorMsg = 'There were one or more errors with your submission.  Please review them below and try again.  If you\'re still having issues please <a href="mailto:support@buyerbridge.io">contact support</a> for futher assistance.';
                        const messageLis = e.response.data.error.messages.map(message  => `<li>${message}</li>`);
                        errorMsg += `<br><br><ul>${messageLis}</ul>`;
                    }

                    // Debounce the error in case it fires immediately
                    setTimeout(() => {
                        this.loadDialog({
                            darkTheme: false,
                            loading: false,
                            color: 'white',
                            headingText: 'Submission Error',
                            text: errorMsg,
                            confirmText: 'Close'
                        });
                    }, 1000);
                });
        },
        clearForm() {
            // Masked fields have an error where they hold the original value
            this.dealershipPhoneNumber = '';

            //Reset the sliders and the budgets
            this.trafficLeadsSlider = 80;
            this.newUsedSlider = 40;
            this.budgetType = 'monthly';
            this.monthlyAdBudget = 0;
            this.dailyAdBudget = 0;
            this.newUsedSliderSettings.rules = [];

            // Reset the form to clear validation
            this.$refs.form.reset();
        },
        setDefaultAreaCodes() {
            if (!this.dealershipPhoneNumber || !this.$refs.phoneField.valid) {
                return;
            }
            const parsedNumber = parsePhoneNumberFromString(this.dealershipPhoneNumber, this.dealershipCountry);
            const areaCode = parsedNumber.nationalNumber.substring(0,3);
            this.marketplacePhoneTrackingAreaCode = areaCode;
            this.advertisingPhoneTrackingAreaCode = areaCode;
        }
    }
};
</script>
<style lang="scss">
.initial-request-container {
    max-width: 800px;
    @media (max-width: 600px) {
        width: 100%;
    }
}
.bg-light-grey-2 {
    background-color: rgba(0, 0, 0, 0.04);
}

.product-container {
    position: relative;
    .product-callout {
        position: absolute;
        top: 20px;
        right: 20px;
    }
    .v-chip {
        .sidebar-menu-open & {
            @media (max-width: 1160px) {
                display: none;
            }
        }
    }
}
</style>
