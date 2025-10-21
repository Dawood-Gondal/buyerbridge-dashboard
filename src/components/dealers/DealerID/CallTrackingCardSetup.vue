<template functional>
    <div class="layout call-tracking-setup-wrapper wrap align-center">
        <div class="flex xs12 md4">
            <div class="layout justify-space-around">
                <div class="flex text-xs-center">
                    <img
                        src="/img/campaign_icon.svg"
                        class="">
                    <p class="mb-0 primary--text font-weight-regular">
                        Campaigns
                    </p>
                </div>
                <div class="flex text-xs-center">
                    <img
                        src="/img/tracking_icon.svg"
                        class="">
                    <p class="mb-0 primary--text font-weight-regular">
                        Tracking
                    </p>
                </div>
                <div class="flex text-xs-center">
                    <img
                        src="/img/analyze_icon.svg"
                        class="">
                    <p class="mb-0 primary--text font-weight-regular">
                        Analyze
                    </p>
                </div>
            </div>
        </div>
        <div class="flex xs12 md5">
            <div class="layout wrap px-4">
                <h3 class="primary--text font-weight-regular mb-2">
                    Take full advantage of your data!
                </h3>
                <p class="mb-0 leading-loose">
                    Call Tracking will report the number of calls received to each trackable number and make a recording of the calls. You'll be able to view call log summaries and see useful caller data like: call duration, caller name, and campaign type.
                    <a @click.prevent="listeners['click']">Setup here</a>
                </p>
            </div>
        </div>
        <div class="flex xs12 md3">
            <div class="layout justify-center wrap">
                <v-btn
                    depressed
                    large
                    color="primary"
                    class="text--white text-none font-weight-bold border-radius-5 bg-green-gradient my-2"
                    @click="listeners['click']">
                    Setup Now
                </v-btn>
            </div>
        </div>
    </div>
</template>

<style>
@media (max-width: 959px) {
    .call-tracking-setup-wrapper {
        margin-top: 30px;
    }
}
</style>
