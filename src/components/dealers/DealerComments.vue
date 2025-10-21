<template>
    <v-container
        fluid
        grid-list-md>
        <v-layout
            row
            wrap>
            <v-flex
                flex
                xs12>
                <v-card>
                    <v-toolbar
                        dark
                        color="teal darken-2">
                        <v-toolbar-title class="white--text">
                            Comments
                        </v-toolbar-title>
                        <v-spacer />
                        <v-btn
                            icon
                            @click.native="show = !show">
                            <v-icon>{{ show ? 'remove_circle_outline' : 'add_circle_outline' }}</v-icon>
                        </v-btn>
                    </v-toolbar>
                    <v-list
                        v-for="c in comments"
                        :key="c.id">
                        <v-list-tile
                            v-clipboard:copy="c.comment"
                            v-clipboard:success="onCopy"
                            v-clipboard:error="onError"
                            avatar
                            @click.prevent>
                            <v-list-tile-content>
                                <v-list-tile-title>&lt;{{ c.created_at.date | localizeTimezone | moment("MMM Do YYYY, h:mm:ss a") }}&gt;&lt;{{ comment.user.name }}&gt;: {{ comment.comment }}</v-list-tile-title>
                            </v-list-tile-content>
                        </v-list-tile>
                    </v-list>

                    <v-slide-y-transition>
                        <v-form
                            v-show="show"
                            ref="commentsForm">
                            <v-card-text>
                                <v-layout row>
                                    <v-flex xs12>
                                        <v-text-field
                                            v-model="comment"
                                            name="comment"
                                            label="Add New Comment"
                                            dark
                                            prepend-icon="comment"
                                            required />
                                    </v-flex>
                                </v-layout>
                                <v-btn @click="createNewComment()">
                                    Add Comment
                                </v-btn>
                            </v-card-text>
                        </v-form>
                    </v-slide-y-transition>
                </v-card>
            </v-flex>
        </v-layout>
    </v-container>
</template>

<script>
    import HTTP from '../../http';
    import ApiQuery from '../../api-query';

    export default {
        data() {
            return {
                comments: [],
                comment: '',
                show: false
            };
        },
        created() {
            this.getComments();
        },
        methods: {
            getComments() {
                this.comments = [];
                (new ApiQuery('dealers/' + this.$route.params.dealer_id + '/comments'))
                    .withRelationships(
                        'comments.user',
                    )
                    .get()
                    .then(response => {
                        this.comments = response.data.data;
                    })
                    .catch(e => {
                        console.log(e);
                    });
            },
            createNewComment() {
                (new HTTP)
                    .post(
                        '/comments',
                        {
                            dealer_id: this.$route.params.dealer_id,
                            user_id: window.getUser().id,
                            comment: this.comment,
                        }
                    )
                    .then(() => {
                        this.$flash('Comment added successfully!', 'green');
                        this.clearForm();
                        this.getComments();
                    })
                    .catch(e => {
                        this.$flash('Error adding new comment!', 'red');
                        console.log(e);
                    });
            },
            clearForm() {
                this.$refs.commentsForm.reset();
            },
            onCopy(e) {
                this.$flash('\''+e.text+'\' copied to clipboard!', 'green');
            },
            onError() {
                this.$flash('Failed to copy text.', 'red');
            }
        }
    };
</script>
