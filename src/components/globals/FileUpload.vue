<template>
    <div class="file-upload-component">
        <div
            v-show="$refs.upload && $refs.upload.dropActive"
            class="drop-active">
            <h3>Drop files to upload</h3>
        </div>
        <div class="upload">
            <ul
                v-if="files.length"
                class="mb-3">
                <li
                    v-for="(file) in files"
                    :key="file.id">
                    <span>{{ file.name }}</span>
                    <span v-if="file.active || file.progress !== '0.00'">
                        ({{ file.progress }}%)
                    </span>
                    <span v-if="file.error">{{ file.error }}</span>
                    <a
                        class="dropdown-item"
                        href="#"
                        @click.prevent="removeFile(file)">Remove</a>
                </li>
            </ul>

            <label
                :for="name"
                class="select-files">
                Drag files anywhere or click to upload
            </label>


            <div class="btn-group">
                <file-upload
                    ref="upload"
                    v-model="files"
                    :extensions="extensions"
                    :accept="accept"
                    :post-action="postAction"
                    :multiple="multiple"
                    :directory="directory"
                    :size="size || 0"
                    :thread="thread < 1 ? 1 : (thread > 5 ? 5 : thread)"
                    :drop="drop"
                    :drop-directory="dropDirectory"
                    :add-index="addIndex"
                    :headers="headers"
                    :success-action="successAction"
                    @input-filter="inputFilter"
                    @input-file="inputFile" />
            </div>
        </div>
    </div>
</template>

<script>
import HTTP from '../../http';
import FileUpload from 'vue-upload-component';
import { mapState } from 'vuex';

export default {
    components: {
        FileUpload,
    },
    props: {
        postAction: {
            default: process.env.VUE_APP_MVP_API_PUBLIC_BASE_URI + '/api/v1/files/upload'
        },
        multiple: {
            default: true
        },
        successAction: {
            default: null
        },
        uploadAuto: {
            type: Boolean,
            default: true
        }
    },
    data() {
        return {
            files: [],
            accept: 'image/png,image/gif,image/jpeg,application/pdf,text/csv',
            extensions: 'gif,jpg,jpeg,png,webp,pdf,csv',
            size: 1024 * 1024 * 2,
            directory: false,
            drop: true,
            dropDirectory: false,
            addIndex: false,
            thread: 3,
            name: 'file',
            headers: null
        };
    },
    computed: {
        ...mapState({
            token: (state) => state.user.token
        })
    },
    created() {
        this.headers = {
            'Authorization': 'Bearer ' + this.token
        };
    },
    methods: {
        inputFilter(newFile, oldFile, prevent) {
            if (newFile && !oldFile) {
                // Before adding a file
                // Filter system files or hide files
                if (/(\/|^)(Thumbs\.db|desktop\.ini|\..+)$/.test(newFile.name)) {
                    return prevent();
                }
                // Filter php html js file
                if (/\.(php5?|html?|jsx?)$/i.test(newFile.name)) {
                    return prevent();
                }
            }
            if (newFile && (!oldFile || newFile.file !== oldFile.file)) {
                // Create a blob field
                newFile.blob = '';
                let URL = window.URL || window.webkitURL;
                if (URL && URL.createObjectURL) {
                    newFile.blob = URL.createObjectURL(newFile.file);
                }
                // Thumbnails
                newFile.thumb = '';
                if (newFile.blob && newFile.type.substr(0, 6) === 'image/') {
                    newFile.thumb = newFile.blob;
                }
            }
        },

        // add, update, remove File Event
        inputFile(newFile, oldFile) {
            if (newFile && oldFile) {
                if (newFile.progress !== oldFile.progress) {
                    // progress
                }
                if (newFile.error && !oldFile.error) {
                    // error
                }
                if (newFile.success && !oldFile.success) {
                    if (typeof(this.successAction) === 'function') {
                        this.successAction(newFile, oldFile);
                    }
                }
            }
            if (!newFile && oldFile) {
                // remove
                if (oldFile.success && oldFile.response.id) {
                    // $.ajax({
                    //   type: 'DELETE',
                    //   url: '/upload/delete?id=' + oldFile.response.id,
                    // })
                }
            }
            // Automatically activate upload
            if (Boolean(newFile) !== Boolean(oldFile) || oldFile.error !== newFile.error) {
                if (this.uploadAuto && !this.$refs.upload.active) {
                    this.$refs.upload.active = true;
                }
            }
        },
        alert(message) {
            alert(message);
        },
        getFiles() {
            return this.files;
        },
        async removeFile(file) {
            if (file.response.path != '') {
                await (new HTTP).post('files/delete', { filePath: file.response.path });
            }
            this.$refs.upload.remove(file);
        }
    }
};
</script>

<style lang="scss">

.select-files {
    background-color: $bg-light-container;
    display: block;
    padding: 40px;
    text-align: center;
    color: $gray;
    border: 1px dashed $gray;
    transition: background-color 0.2s ease-in-out;
    &:hover {
        background-color: darken($bg-light-container, 10%);
        cursor: pointer;
    }
}
</style>
