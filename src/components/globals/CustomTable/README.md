# Custom Table Component
======================
This section describes how the prop interface should work on the custom
table component.

`index.vue`

```js
export default {
    props: {
        /**
         * Defines how each field should be handled and contains an array
         * of objects.  See example usage for more information
         *
         * ```
         * {
         *   id: 'some_field',         // A unique key for column ordering, external filtering, etc
         *   header: 'Some Field',     // (required) The column header.  Can also be an object `{ top: 'Value', bottom: 'Value' }`
         *   value: 'vehicle.field',   // (required, unless component) JSON path string notation to the primary (passed to lodash get())
         *                             // Can also be an object `{ top: 'Value', bottom: 'Value' }`
         *   align: 'right',           // The th and td alignment
         *   width: '120px',           // The width of the cell (applied to the th)
         *   sortable: true,           // Determines whether the user can sort the field (uses value).  Defaults to false
         *   filter: 'search'          // The type of filter to apply.  Options: search, multiple, single.  By default this is not set
         *   total: true               // Determines if show the total field for this column. By default this is not set
         *   format: 'currency'        // if we have total field we can format it. Options: 'currency', 'number', 'percent' etc.
         *   tooltip: 'some text'      // text for tooltip that will show up on mouseover
         *   type: 'component',        // Determines how the field renders.  Options: component, single, stacked.  Defaults to single
         *   component: function       // The component itself or a callback to lazy load.  Only active if type = component
         *   props: function|object    // A function or object representing the props to be passed to the component, if active
         * }
         * ```
         *
         */
        fields: {
            type: Array,
            required: true
        },
        /**
         * An array of objects representing the items that make up the rows
         * in the table.
         */
        items: {
            type: Array,
            required: true
        },
        /**
         * An array of objects containing the available bulk operations
         * with defined callbacks to execute once the operation is selected
         * See example usage for more information
         */
        actions: {
            type: Array,
            default: () => []
        },
        /**
         * The default number of rows per page.  If rowsPerPageItems is supplied
         * this must be included in that array.
         */
        rowsPerPage: {
            type: Number,
            default: 25
        },
        /**
         * Controls the options displayed in the rows per page dropdown
         *
         * -1 represents allowing the user to select "All Pages"
         */
        rowsPerPageItems: {
            type: Array,
            default: () => [5, 10, 25, 50, -1]
        },
        /**
         * Hides the entire header area (overriding any additional configurations
         * to hide controls)
         */
        hideHeader: {
            type: Boolean,
            default: false
        },
        /**
         * Hides the sorting field above the table (can be overridden by hideHeader)
         */
        hideSort: {
            type: Boolean,
            default: false
        },
        /**
         * Hides the search field above the table (can be overridden by hideHeader)
         */
        hideSearch: {
            type: Boolean,
            default: false
        },
        /**
         * Overrides the label used in the header search field
         */
        searchLabel: {
            type: String,
            default: 'Search'
        }
        /**
         * Allows user to override key used in v-for for the table component
         * which can be useful when navigating duplicate key issues
         *
         * @example 'vehicle.vin'
         */
        itemKey: {
            type: String,
            default: null
        },
        /**
         * Controls whether the table will support expanding a row with the
         * contents of the expand slot
         */
        expandable: {
            type: Boolean,
            default: false
        },
        /**
         * Controls whether the field filters display in the table header.
         * Setting the filter attribute in the fields objects alone will not
         * activate the headers.
         */
        hasFilters: {
            type: Boolean,
            default: false
        },
        /**
         * Controls the minimum width of the table since we're using `table-layout: fixed;`
         * to manage table size/
         */
        minWidth: {
            type: String,
            default: '100%'
        },
        /**
         * Hides the margins around the table so it can display flush to the edges
         */
        hideMargins: {
            type: Boolean,
            default: false
        },
        /**
         * Set the pagination property to allow for external control of the table's
         * pagination -- generally intended for server-side usage. See examples for
         * usage information.
         *
         * ```
         * {
         *   descending: boolean,
         *   page: number,
         *   rowsPerPage: number // -1 for All
         *   sortBy: string,
         * }
         * ```
         */
        pagination: {
            type: Object,
            default: () => {}
        },
        /**
         * Required when the table is being externally controlled to tell the child
         * how many items exist for paging, etc
         */
        totalItems: {
            type: Number,
            default: 0
        }
        /**
         * Set the filters property to allow for external control of the table's
         * filters -- generally intended for server-side usage. See examples for
         * usage information.
         */
        filters: {
            type: Object,
            default: () => {}
        },
        /**
         * Determines whether the loading indicator should display
         */
        loading: {
            type: Boolean,
            default: false
        },
        /**
         * Controls what displays in the notification bar at the top of the table
         */
        notification: {
            type: String,
            default: null
        },
        /**
         * The type of notification to display (primarily determines the color scheme)
         *
         * @values info, error, warning
         */
        notificationType: {
            type: Boolean,
            default: 'info'
        },
        /**
         * Controls if we need to display 'Totals' at the bottom of table
         */
        hasTotals: {
            type: Boolean,
            default: false
        },
        /**
         * Controls if we can select rows for 'bulk actions'
         */
        selectable: {
            type: Boolean,
            default: false
        },
        /**
         * Controls if we can see additional menu ('three dots' menu at the end of each row)
         */
        hasMenu: {
            type: Boolean,
            default: false
        },
        /**
         * Controls if we have column customization functionality
         */
        hasCustomization: {
            type: Boolean,
            default: false
        },
        /**
         * Controls margin from the top for sticky header
         */
        headerMargin: {
            type: Number,
            default: 70,
        }
    }
}
```
# Table Cell
----------
We would suggest separating the table cells into their own component
since this will require dynamically navigating each one based on the
way they're displayed.

The pseudo-code below can be used as a guide to see how we would like
the `fields` prop in the parent to function -- mainly looking at the
ability to pass in a custom component and define its props.

`TableCell.vue`
```vue
<template>
    <td>
        <template v-if="config.type == 'component'">
            <component
                :is="config.component"
                v-bind="cellProps" />
        </template>
        <template v-if="config.type == 'stacked'">
            <span>{{ config.value.top }}</span>
            <span>{{ config.value.bottom }}</span>
        </template>
        <template v-else>
            {{ config.value }}
        </template>
    </td>
</template>

<script>
export default {
    props: {
        config: {
            type: Object
        },
        item: {
            type: Object
        }
    },
    computed: {
        cellProps() {
            // Ensure that the configuration is setup correctly
            if (this.config.type !== 'component' &&
                (
                    typeof this.config.props !== 'function' ||
                    typeof this.config.props !== 'object'
                )
            ) {
                return {}
            }

            // If the user has passed the props as a function call it with the
            // item and config for this cell so the component can decide how to
            // handle the data
            if (typeof this.config.props == 'function') {
                return this.config.props.call(null, this.item, this.config);
            }

            // Fall back to allowing a basic object
            return this.config.props;
        }
    }
}
</script>
```

# Example implementation in `CustomTable.vue`
```vue
<template>
    <tr
        v-for="(item, index) in displayedItems"
        :key="this.getItemKey(item, index)">
        <table-cell
            v-for="(cell, cellIndex) in displayedCells"
            :key="cellIndex"
            :config="cell"
            :item="item" />
    </tr>
</template>

<script>
export default {
    props: {}, // See props docs
    methods: {
        getItemKey(item, index) {
            return this.itemKey ? get(item, this.itemKey) : `${this.currentPage}-${index}`;
        }
    }
}
</script>
```


# Example Usage With Internal Data
================================
The following shows example usage to continue supporting how we envision
the props interface working.  In this instance, we're assuming that the
consumer is supplying internal data (e.g. no server controlling paging & filters)

Important notes:
* Similar to Vuetify we would like to support a scoped slot that allows the consumer
to control the contents of the expandable area
* Like the example scoped slot we want to control the "menu" area at the end of the row
with another scoped slot.
* This example also shows how we would like the bulk actions to function where the custom
table component should have a minimal role in the actual action.  It's role is solely to
execute the provided function and pass it the selected rows.  The consumer also has the
ability to determine whether the table component should display a confirmation dialog
before executing the function


`ExampleTableUsage.vue`

```vue
<template>
    <custom-table
        :items="items"
        :fields="fields"
        :actions="actions"
        rows-per-page="20"
        min-width="1200px"
        hide-header
        hide-search
        hide-sort
        hide-margins
        expandable>
        <template #expand="{ item }">
            <div>Some VIN: {{ item.vehicle.vin }}</div>
        </template>
        <template #menu="{ item }">
            <div>Menu stuff here</div>
        </template>
    </custom-table>
</template>

<script>
export default {
    data() {
        return {
            presets: [{
                label: 'Some Preset',
                columns: ['vin', 'some_field']
            }],
            actions: [{
                label: 'Generate PDF',
                callback: this.generatePdf,
                showConfirmation: true
            }],
            fields: [{
                id: 'vin',
                header: 'VIN',
                value: 'vehicle.vin', // get('vehicle.vin')
                align: 'right',
                width: '120px',
                sortable: true,
                filter: 'search'
                type: 'value'
            },{
                id: 'some_field',
                header: 'Some Field',
                value: 'vehicle.field',
                align: 'right',
                width: '120px',
                sortable: true,
                filter: 'search'
                type: 'component',
                component: () => import('./SomeComponent'),
                props(item) {
                    return {
                        something: item.vehicle.field,
                        somethingElse: false
                    }
                }
            },{
                id: 'make_model',
                header: {
                    top: 'Vehicle Make'
                    bottom: 'Model',
                },
                value: {
                    top: 'vehicle.make',
                    bottom: 'vehicle.model',
                },
                align: 'right',
                width: '80px',
                sortable: true,
                filter: 'multiple',
                type: 'stacked'
            }]
        }
    },
    methods: {
        generatePdf(items) {
            // do stuff with rows
        }
    }
}
</script>
```


# Example Usage With External Data
================================
The example below shows how the table component can be controlled externally
for applications where paging & filtering need to be controlled server-side.
This example uses the BuyerBridge internal API pattern for demonstration purposes
but should generally be considered pseudo-code as far as the API goes.  The patterns
demonstrated here should work for any API.

```vue
<template>
    <custom-table
        :items="items"
        :fields="fields"
        :pagination="pagination"
        :total-items="totalItems"
        :filters="filters"
        :loading="loading"
        :notification-type="!!error ? 'error' : null"
        :notification="error" />
</template>

<script>
export default {
    data() {
        return {
            loading: false,
            error: null,
            // pagination object is required if we have external type of data
            // we are able to control type of 'sorting', 'descending', 'rows per page' and starting page
            pagination: {
                sortBy: 'vin',
                descending: true,
                rowsPerPage: 50,
                page: 1,
                // it is also required to have initial meta keys. Values then will be set dynamically from our API
                meta: {
                    totalItems: null,
                    current_page: null,
                    last_page: null,
                    to: null,
                    from: null,
                }
            },
            // Allow consumers to control initial filters - can also be `{}`
            filters: {
                field1: 'Test',
                field2: ['Value1', 'Value2']
            },
            fields: [{
                id: 'field1',
                header: 'Field 1',
                value: 'field1',
                filter: 'search'
            },
            {
                id: 'field2',
                header: 'Field 2',
                value: 'field2',
                filter: 'multiple'
            }]
        }
    },
    created() {
        this.getData();
    },
    watch: {
        pagination() {
            this.getData();
        },
        filters() {
            this.getData();
        }
    },
    methods: {
        async getData() {
            try {
                this.loading = true;
                this.error = null;

                const data = {
                    filters: this.filters
                    page: this.pagination.page
                    page_size: this.pagination.rowsPerPage
                    sort_by: this.pagination.sortBy,
                    sort_direction: this.pagination.descending ? 'desc' : 'asc'
                };

                const response = this.$http.get('/api', data);

                this.items = response.data.data;

                this.totalItems = response.data.meta.total

                // NOTE: Please see more detailed example of working with external data in 'CustomTableDemoExternal.vue'
            } catch(error) {
                this.error = 'Something went wrong';
            } finally {
                this.loading = false;
            }
        }
    }
}
</script>
```