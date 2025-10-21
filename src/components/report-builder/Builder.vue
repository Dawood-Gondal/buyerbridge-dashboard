<template>
    <div
        id="report-builder"
        @click="pageNavActions.show = false">
        <loader
            v-if="templateLoading"
            label="Loading Report..."
            class="report-loader" />
        <template v-else>
            <page-nav
                id="navigation"
                @addPage="showAddPage = true"
                @showPageNavActions="positionPageNavActions"
                @hidePageNavActions="pageNavActions.show = false" />
            <page-nav-actions
                v-if="pageNavActions.show"
                :page-index="pageNavActions.pageIndex"
                :top="pageNavActions.top"
                @showPageSettings="showPageSettingsFromNav" />
            <add-page-slideout
                v-model="showAddPage"
                :pages="pages" />
            <div id="toolbar">
                <div class="inputs">
                    <div class="input">
                        <v-text-field
                            :value="template.name"
                            class="v-text-field-light"
                            name="template-name"
                            label="Template Name"
                            @input="updateTemplate({ name: $event })" />
                    </div>
                    <div class="input">
                        <dealer-picker-global
                            class="builder-variant" />
                    </div>
                    <div class="input">
                        <date-range-picker-presets class="builder-variant" />
                    </div>
                    <div class="preview-toggle">
                        <v-switch
                            v-model="showReportPreview"
                            color="light-blue"
                            label="Toggle Preview" />
                    </div>
                </div>
                <div class="actions">
                    <a
                        class="action help-link"
                        target="_blank"
                        href="https://support.buyerbridge.com/knowledge/omnisocial-pdf-report-builder">
                        <span class="text">Need help?</span>
                        <!-- eslint-disable-next-line -->
                    <svg height="20" viewBox="0 0 20 20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="m12.8188372 6.77232558c-.2713953-.27116279-.2713953-.71534884 0-.98651163l3.6646512-3.66465116c.2713953-.27116279.7153488-.27116279.9865116 0l.4088372.40883721c.2713954.27116279.2713954.71534884 0 .98651163l-3.6646512 3.66465116c-.2713953.27116279-.7153488.27116279-.9865116 0zm0 6.45534882c-.2713953.2711628-.2713953.7153489 0 .9865116l3.6646512 3.6646512c.2713953.2711628.7153488.2711628.9865116 0l.4088372-.4088372c.2713954-.2711628.2713954-.7153488 0-.9865116l-3.6646512-3.6646512c-.2713953-.2711628-.7153488-.2711628-.9865116 0zm-5.63767441-6.45534882c.27139535-.27116279.27139535-.71534884 0-.98651163l-3.66465116-3.66465116c-.27139535-.27116279-.71534884-.27116279-.98651163 0l-.40883721.40883721c-.27139535.27116279-.27139535.71534884 0 .98651163l3.66465116 3.66465116c.27139535.27116279.71534884.27116279.98651163 0zm-.40883721 6.04651162c-.27139535-.2711628-.71534884-.2711628-.98651163 0l-3.66465116 3.6646512c-.27139535.2711628-.27139535.7153488 0 .9865116l.40883721.4088372c.27139535.2711628.71534884.2711628.98651163 0l3.66465116-3.6646512c.27139535-.2711627.27139535-.7153488 0-.9865116zm-1.31534884-.3288372c.07209303-.0723256.15441861-.1293023.24046512-.1793023-.37023256-.687907-.58116279-1.4744186-.58116279-2.3106977 0-.83627907.21093023-1.6227907.58116279-2.31093023-.08604651-.05-.16837209-.10697675-.24046512-.17930233l-3.47976744-3.47953488c-1.24186046 1.66604651-1.9772093 3.73209302-1.9772093 5.96976744 0 2.2376744.73534884 4.3037209 1.9772093 5.9697674zm7.03302326-7.03302326 3.4797674-3.47976744c-1.666279-1.24186046-3.7318604-1.9772093-5.9697674-1.9772093-2.23790698 0-4.30348837.73534884-5.96976744 1.9772093l3.47976744 3.47976744c.07209302.07232559.12930233.15441861.17930233.24023256.68790697-.37023256 1.47465116-.58093023 2.31069767-.58093023.8360465 0 1.6227907.21069767 2.3106977.58093023.05-.08581395.1072093-.16813953.1793023-.24023256zm5.5327907-1.42674418-3.4797674 3.47976744c-.0720931.07232558-.1544186.12930233-.2404652.17930233.3702326.68790697.5811628 1.4744186.5811628 2.31069767 0 .8362791-.2109302 1.6227907-.5811628 2.3109302.0860466.05.1683721.1069768.2404652.1793024l3.4797674 3.4795348c1.2418605-1.6660465 1.9772093-3.732093 1.9772093-5.9697674 0-2.23767442-.7353488-4.30372093-1.9772093-5.96976744zm-5.5327907 10.51279074c-.072093-.0723256-.1293023-.1544186-.1793023-.2402326-.687907.3702326-1.4746512.5809302-2.3106977.5809302-.83604651 0-1.6227907-.2106976-2.31069767-.5809302-.05.085814-.10720931.1681395-.17930233.2402326l-3.47976744 3.4797674c1.66627907 1.2418605 3.73186046 1.9772093 5.96976744 1.9772093 2.237907 0 4.3034884-.7353488 5.9697674-1.9772093z" fill="#8f9ea6"/></svg>
                    </a>
                    <button
                        class="action"
                        @click="duplicationConfirmation = true">
                        <span class="text">Duplicate</span>
                        <!-- eslint-disable-next-line -->
                    <svg height="20" viewBox="0 0 20 20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="m17.9612303 3.0561168h-9.91959517c-.27394785 0-.50774396.09683381-.70136509.29045493-.19364437.19362113-.29045493.42741724-.29045493.70136509v9.91959518c0 .2739479.09681056.507744.29045493.7013651.19362113.1936211.42741724.2904549.70136509.2904549h9.91959517c.2739246 0 .5077207-.0968338.7013651-.2904549.1936211-.1936211.2904317-.4274172.2904317-.7013651v-9.91959518c0-.27394785-.0968106-.50774396-.2904317-.70136509-.1936444-.19362112-.4274405-.29045493-.7013651-.29045493m-14.87962526 2.15456974v12.72505556c0 .2739478.09681056.5077207.29045493.7013651.19362112.1936444.42739399.2904549.70136509.2904549h12.72503234c-.2066176.5837463-.5656583 1.0603826-1.0770292 1.4298855-.5113941.3694797-1.0875146.5542195-1.7284312.5542195h-9.91957194c-.82151806 0-1.52288315-.2906176-2.10411851-.8718297-.58121212-.5812122-.87180655-1.2825772-.87180655-2.1040953v-9.91959521c0-.64056787.18473985-1.21671161.55421954-1.72840797.36950295-.51169637.84611595-.87071383 1.4298855-1.07705238m4.96003009-4.13818654h9.91959517c.8215181 0 1.5228832.29059443 2.1040953.87180655.5812121.58123536.8718298 1.28260045.8718298 2.10411851v9.91957194c0 .8215181-.2906177 1.5228832-.8718298 2.1040953s-1.2826005.8718298-2.1040953.8718298h-9.91959517c-.82151806 0-1.52288315-.2906177-2.10409526-.8718298-.58123537-.5812121-.8718298-1.2825772-.8718298-2.1040953v-9.91957194c0-.82151806.29059443-1.52288315.8718298-2.10411851.58121211-.58121212 1.2825772-.87180655 2.10409526-.87180655" fill="#8f9ea6" fill-rule="evenodd" transform="translate(-1 -1)"/></svg>
                    </button>
                    <button
                        class="action"
                        @click="saveAndExit">
                        <span class="text"><span v-if="canSave">Save &amp;</span> Exit</span>
                        <!-- eslint-disable-next-line -->
                    <svg height="23" viewBox="0 0 23 23" width="23" xmlns="http://www.w3.org/2000/svg"><path d="m12.5 1.4147c6.1222421 0 11.0853 4.96305786 11.0853 11.0853 0 6.1222421-4.9630579 11.0853-11.0853 11.0853-6.12224214 0-11.0853-4.9630579-11.0853-11.0853 0-6.12224214 4.96305786-11.0853 11.0853-11.0853zm1.3783988 4.8353h-2.7567976v4.9044266h-4.8716012v2.7540241h4.8716012v4.8415493h2.7567976v-4.8415493h4.8716012v-2.7540241h-4.8716012z" fill="#8f9ea6" fill-rule="evenodd" transform="matrix(.70710678 -.70710678 .70710678 .70710678 -6.17767 11.5)"/></svg>
                    </button>
                </div>
            </div>
            <report-editor
                id="report-editor"
                :show-report-preview="showReportPreview"
                @showPageSettings="showPageSettingsWithIndex" />
            <page-settings-slideout
                v-model="showPageSettings"
                :region-index="regionIndex" />
            <styled-dialog v-model="duplicationConfirmation">
                <div class="duplication-modal">
                    <action-button
                        class="modal-close"
                        icon="close"
                        color="blue"
                        @click="duplicationConfirmation = false" />
                    <h2>Name your new template</h2>
                    <p class="duplication-subtitle">
                        This is what your template will be referenced by. It will also be displayed as the title of the report upon generation.
                    </p>
                    <v-form
                        v-model="duplicationValid"
                        @submit.prevent="duplicateTemplate">
                        <v-text-field
                            v-model="duplicationName"
                            class="styled-field"
                            :rules="nameRules"
                            label="Template Name"
                            required />
                        <styled-button
                            class="next-button"
                            :loading="loading"
                            :disabled="!duplicationValid || loading">
                            SAVE
                        </styled-button>
                    </v-form>
                    <div class="error-message">
                        {{ duplicationError }}
                    </div>
                </div>
            </styled-dialog>
        </template>
    </div>
</template>

<script>
import InitMetricsMixin from '@/mixins/init-metrics';
import { mapActions, mapGetters, mapState } from 'vuex';

import AddPageSlideout from './AddPageSlideout';
import PageSettingsSlideout from './PageSettingsSlideout';
// import template from './template-example.json';
import PageNav from './PageNav';
import PageNavActions from './PageNavActions';
import ReportEditor from './ReportEditor';
import Loader from '@/components/globals/Loader';

import DateRangePickerPresets from '@/components/globals/DateRangePickerPresets';
import DealerPickerGlobal from '@/components/globals/DealerPickerGlobal';
import StyledDialog from '@/components/globals/StyledDialog';
import StyledButton from '@/components/globals/StyledButton';
import ActionButton from '@/components/globals/ActionButton';
import TemplatesApi from '@/templates-api';

export default {
    name: 'Builder',
    components: {
        StyledDialog,
        StyledButton,
        ActionButton,
        DateRangePickerPresets,
        DealerPickerGlobal,
        PageNav,
        PageNavActions,
        AddPageSlideout,
        ReportEditor,
        Loader,
        PageSettingsSlideout
    },
    mixins: [InitMetricsMixin],
    data() {
        return {
            loading: false,
            selectedAccountId: null,
            showAddPage: false,
            pageNavActions: {
                pageIndex: 0,
                show: false,
                top: 75,
            },
            templateLoading: true,
            templateSaving: false,
            templateError: '',
            showPageSettings: false,
            showReportPreview: false,
            fullTemplate: {},
            duplicationName: '',
            duplicationError: '',
            duplicationValid: false,
            duplicationConfirmation: false,
            nameRules: [ v => !!v || 'Name is required' ],
            regionIndex: 0
        };
    },
    computed: {
        ...mapState({
            template: (state) => state.report.template,
            pages: (state) => state.report.template.pages,
            activePageIndex: (state) => state.report.activePageIndex,
            currentAgencyId: (state) => state.agency.currentAgency.id,
        }),
        ...mapGetters([
            'userIsAdmin',
            'currentUser',
        ]),
        canSave() {
            return this.userIsAdmin || this.currentUser.agency.id == this.fullTemplate.agency_id;
        }
    },
    created() {
        this.$title = 'Report Builder';

        this.templatesApi = new TemplatesApi();
        this.loadTemplate(this.$route.params.template_id);
    },
    methods: {
        ...mapActions([
            'setTemplate',
            'setActivePageIndex',
            'updateTemplate'
        ]),
        addPage() {
            this.showPageSlideout = true;
        },
        positionPageNavActions({ top, pageIndex }) {
            this.pageNavActions.pageIndex = pageIndex;
            this.pageNavActions.top = top;
            this.pageNavActions.show = true;
        },
        showPageSettingsFromNav(pageIndex) {
            this.regionIndex = 0;
            this.setActivePageIndex(pageIndex);
            this.showPageSettings = true;
        },
        showPageSettingsWithIndex(regionIndex) {
            this.regionIndex = regionIndex;
            this.showPageSettings = true;
        },
        async loadTemplate(templateId) {
            try {
                this.templateLoading = true;
                const template = await this.templatesApi.getTemplate(templateId);
                this.fullTemplate = template;
                this.setTemplate(template.configuration);
            } catch(error) {
                console.log('Something went wrong:',error);
                this.templateError = error.message;
            } finally {
                this.templateLoading = false;
            }
        },
        async duplicateTemplate() {
            try {
                this.loading = true;
                this.duplicationError = '';
                // eslint-disable-next-line
                const duplicatedTemplate = structuredClone(this.template);
                duplicatedTemplate.name = this.duplicationName;
                // find 'Front Cover' and set new template name there
                duplicatedTemplate.pages.forEach(page => {
                    if (page.title === 'Front Cover') {
                        page.slots.forEach(slot => {
                            if (slot.name === 'title') {
                                const slotValue = slot.value;
                                if (slotValue) { slot.eval = 'brand.template_name' }
                            }
                        });
                    }
                });
                const templateData = {
                    agencyId: this.currentAgencyId,
                    name: this.duplicationName,
                    config: duplicatedTemplate
                };
                const response = await this.templatesApi.createTemplate(templateData);
                if (response.data.id) {
                    this.duplicationName = '';
                    this.duplicationConfirmation = false;
                    this.$flash('Report duplicated successfully', 'green');
                }
            } catch(error) {
                const duplication = error.response?.data?.error?.messages[0]?.includes('Duplicate') ?? false;
                if (duplication) {
                    this.duplicationError = 'Template name already exists. Please choose another Template name.';
                } else {
                    console.error(error);
                }
            } finally {
                this.loading = false;
            }
        },
        async saveAndExit() {
            if(this.canSave) {
                try {
                    this.templateSaving = true;
                    await this.templatesApi.updateTemplate({
                        templateId: this.$route.params.template_id,
                        data: {
                            display_name: this.template.name,
                            configuration: this.template
                        }
                    });
                } catch(error) {
                    console.log('Something went wrong:',error);
                    this.templateError = error.message;
                } finally {
                    this.templateSaving = false;
                }
            }

            this.$destroy();
            this.$router.push({ name: 'report-templates' });
        }

    }
};
</script>
<style lang="scss">
.preview-toggle {
    .v-input--selection-controls {
        margin: 0;
        padding: 0;
        .v-input__slot {
            margin-bottom: 0;
        }
    }
    .v-messages {
        display: none;
    }
    .v-label {
        font-size: 9px;
        text-transform: uppercase;
        font-weight: 600;
    }
}
.help-link {
    text-decoration: none;
}
</style>

<style lang="scss" scoped>
.report-loader {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%);
}
#report-builder {
    display: flex;
    flex-direction: row;
    height: 100%;
}
#navigation {
    position: fixed;
    z-index: 15;
    top: 0;
    left: 0;
    width: 180px;
    height: 100%;
    padding-top: 45px;
    padding: 45px 20px;
    background: #F7F8FC;
    border-right: 1px solid #D3D9DC;
}
#report-editor {
    padding: 20px 90px 60px 60px;
    position: relative;
    width: calc(100% - 180px);
    top: 70px;
    left: 180px;
}
#toolbar {
    position: fixed;
    z-index: 10;
    width: calc(100% - 180px);
    left: 180px;
    color: $gray-text;
    top: 0;
    display: flex;
    padding: 5px 0;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    background: $gray-darkest;
    .inputs,
    .actions {
        display: flex;
        flex-direction: row;
        align-items: center;
    }
    .inputs {
        margin-left: 30px;
    }
    .input {
        margin: 0 10px;
        width: 230px;
    }
    .action {
        color: $gray-text;
        padding: 0 20px;
        border-left: 1px solid $gray-text;
        display: flex;
        flex-direction: row;
        align-items: center;
        height: 32px;

        &:hover {
            .text {
                color: #D3D9DC;
            }
            path {
                fill: #D3D9DC;
            }
        }
        .text {
            margin-right: 10px;
        }
    }
    .preview-toggle {
        position: absolute;
        left: 535px;
        top: 78px;
        padding: 10px;
        background: #F7F8FC;
        border: 1px solid #D3D9DC;
        border-top: none;
        border-radius: 0 0 9px 9px;
        box-shadow: 0 0 4px rgba(0, 0, 0, 0.1);
    }
}
.duplication-modal {
    .modal-close {
        position: absolute;
        top: 15px;
        right: 15px;
    }
    .next-button {
        display: flex;
        margin: 0 auto;
        margin-top: 30px;
        height: 40px;
        white-space: nowrap;
    }
    .duplication-subtitle {
        margin-bottom: 30px;
        margin-top: 10px;
    }
}
.error-message {
    text-align: center;
    margin-top: 15px;
    color: $error-500;
}
</style>