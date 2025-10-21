<template>
    <styled-slideout
        label="Budgeting Tool"
        :value="value"
        :width="1000"
        @input="$emit('input', $event)">
        <div class="header budget-header">
            <div class="budget-pacing">
                <div class="flexed columned">
                    <div class="blue-word">
                        ALL CHANNELS
                    </div>
                    <div class="lh-16">
                        <icon
                            size="15"
                            name="facebook" />
                        <icon
                            class="ml-2"
                            size="15"
                            name="snapchat" />
                        <icon
                            class="ml-2"
                            size="15"
                            name="pinterest" />
                        <icon
                            class="ml-2"
                            size="15"
                            name="tiktok" />
                    </div>
                </div>
                <div class="targeting flexed ml-4">
                    <div class="pl-4 pr-4 flexed columned">
                        <div class="blue-word">
                            SPEND
                        </div>
                        <div class="black-word lh-16">
                            $15,000
                        </div>
                    </div>
                    <div class="targeting__progress flexed">
                        <v-progress-linear
                            color="#42a5f5"
                            height="15"
                            :value="50"
                            class="mt-2 mb-0" />
                    </div>
                    <div class="pl-4 pr-4 flexed columned">
                        <div class="blue-word">
                            TARGET
                        </div>
                        <div class="black-word lh-16">
                            <span class="mr-1 black-word">$20,000</span>
                        </div>
                    </div>
                </div>
                <div class="projection flexed columned">
                    <div class="blue-word">
                        PROJECTION
                    </div>
                    <div class="green-word bold lh-16">
                        $24234.00
                    </div>
                </div>
                <div class="projection flexed columned">
                    <div class="blue-word">
                        OVER
                    </div>
                    <div class="green-word bold lh-16">
                        <big>+.5%</big>
                    </div>
                </div>
                <div class="commit-wrapper flexed">
                    <styled-button
                        class="selected-button"
                        @click="showCommitModal = !showCommitModal">
                        COMMIT BUDGETS
                    </styled-button>
                </div>
            </div>
        </div>
        <div class="budgeting">
            <h3>
                {{ currentMonth }} Budget Settings
            </h3>
            <p class="main-description">
                Discovering valuable truths cleansing indigo child, entheogen non-attachment may ple yerba matte
                surrender cuddle party. Tie-dy community stevia, pranayama Esalen. World soul change agent five rhythms, manifestation positive affirmation beltane optimal
                frequency djembe Big Sur vitamin-rich
            </p>
            <budgeting-table />
            <div class="flexed mb-5">
                <styled-button
                    class="selected-button"
                    @click="showCommitModal = !showCommitModal">
                    COMMIT BUDGETS
                </styled-button>
            </div>
        </div>
        <commit-modal v-model="showCommitModal" />
    </styled-slideout>
</template>

<script>
import CommitModal from '@/components/playbook-management/CommitModal';
import Icon from '@/components/globals/Icon';
import moment from 'moment';
import StyledButton from '@/components/globals/StyledButton';
import StyledSlideout from '@/components/globals/StyledSlideout';
import BudgetingTable from '@/components/playbook-management/BudgetingTable';

export default {
    name: 'MarketplaceSettingsSlideout',
    components: {
        CommitModal,
        StyledButton,
        StyledSlideout,
        BudgetingTable,
        Icon
    },
    props: {
        value: {
            type: Boolean,
            required: true,
        },
    },
    data() {
        return {
            showCommitModal: false,
            currentMonth: moment().format('MMMM'),
        };
    },
    computed: {

    },
    watch: {
        showCommitModal() {
            if (this.showCommitModal === true) {
                this.$emit('modal-active', true);
            } else {
                this.$emit('modal-active', false);
            }
        }
    },
    mounted() {

    },
    methods: {

    },
};
</script>

