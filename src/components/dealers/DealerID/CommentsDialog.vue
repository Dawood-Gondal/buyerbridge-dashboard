<template>
    <styled-slideout
        :value="value"
        @input="$emit('input', $event)">
        <div class="pa-5">
            <h2 class="primary--text font-weight-regular mb-4">
                Comments
            </h2>

            <div
                v-if="loadingComments"
                class="text-xs-center">
                <loader />
            </div>

            <div
                v-else
                class="pa-2">
                <div
                    v-for="comment in comments"
                    :key="comment.id">
                    <p class="mb-0">
                        {{ comment.comment }}
                    </p>
                    <p class="grey--text">
                        <em>
                            Submitted {{ comment.created_at.date | localizeTimezone | moment("MMM Do YYYY, h:mma") }}
                            <template v-if="comment.user">
                                by {{ comment.user.name }}
                            </template>
                        </em>
                    </p>
                </div>
            </div>


            <v-form
                id="comment-add-form"
                ref="commentsForm"
                v-model="valid"
                @submit.prevent="createNewComment()">
                <v-text-field
                    v-model="newComment"
                    name="comment"
                    label="Add New Comment"
                    prepend-icon="comment"
                    :rules="requiredRules" />

                <v-checkbox
                    v-if="$userHasRole(['admin', 'super_admin'])"
                    v-model="internal"
                    label="Make comment internal"
                    :value="internal" />

                <v-btn
                    type="submit"
                    form="comment-add-form"
                    :loading="loadingAddComment"
                    :disabled="!valid"
                    depressed
                    outline
                    large
                    color="primary"
                    class="text-none font-weight-bold">
                    Add Comment
                </v-btn>
            </v-form>
        </div>
    </styled-slideout>
</template>

<script>
import HTTP from '../../../http';
import ApiQuery from '../../../api-query';
import Loader from '../../globals/Loader';
import { mapState } from 'vuex';
import { requiredRules } from '../../../helpers/validationRules';
import StyledSlideout from '../../globals/StyledSlideout';

export default {
    components: {
        Loader,
        StyledSlideout
    },
    props: {
        dealer: {
            type: Object,
            required: true
        },
        value: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            newComment: '',
            comments: [],
            show: false,
            loadingComments: false,
            loadingAddComment: false,
            requiredRules,
            valid: true,
            internal: false
        };
    },
    computed: {
        ...mapState({
            user: (state) => state.user.user
        })
    },
    watch: {
        dealer(newDealer, oldDealer) {
            const newDealerId = newDealer.id || null;
            const oldDealerId = oldDealer.id || null;
            if (newDealerId !== oldDealerId) {
                this.loadComments();
            }
        }
    },
    created() {
        this.loadComments();
    },
    methods: {
        async getComments() {
            const api = new ApiQuery('dealers/' + this.dealer.id + '/comments');
            const response = await api.withRelationships('comments.user').get();

            if (!response.data.data.length) {
                return [];
            }

            return response.data.data;
        },
        async loadComments() {
            this.loadingComments = true;
            try {
                this.comments = [];
                this.comments = await this.getComments();
            } catch(e) {
                console.log(e);
            } finally {
                this.loadingComments = false;
            }
        },
        async createNewComment() {
            this.loadingAddComment = true;
            try {
                const data = {
                    dealer_id: this.dealer.id,
                    user_id: this.user.id,
                    comment: this.newComment,
                    public: !this.internal,
                };
                await (new HTTP).post('/comments', data);

                this.$flash('Comment added successfully!', 'green');
                this.clearForm();
                this.comments = await this.getComments();
            } catch(e) {
                this.$flash('Error adding new comment!', 'red');
                console.log(e);
            } finally {
                this.loadingAddComment = false;
            }
        },
        clearForm() {
            this.$refs.commentsForm.reset();
        }
    }
};
</script>
