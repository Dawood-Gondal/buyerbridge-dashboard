<template>
    <div class="asset-attribute-container">
        <div class="asset-attribute-title">
            <div>
                Attributes
            </div>
            <div
                class="clear-all-attrubutes-link"
                @click="uncheckAttributes">
                Clear all
            </div>
        </div>

        <div class="asset-attributes-content">
            <div class="asset-attribute-title">
                Attributes
            </div>
            <div class="attribute-selection-container">
                <div
                    v-for="attribute in attributes"
                    :key="attribute.id"
                    class="attribute-selection-row">
                    <label
                        class="styled-checkbox">
                        <input
                            type="checkbox"
                            :checked="attribute.checked">
                        <span class="styled-checkbox-checkmark" />
                    </label>
                    <div>
                        {{ attribute.title }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>


export default {
data() {
    return {
        attributes: [
            {
                id: 1,
                title: 'Facet Item',
                checked: true
            },
            {
                id: 2,
                title: 'Facet Item',
                checked: true
            },
            {
                id: 3,
                title: 'Facet Item',
                checked: true
            },
            {
                id: 4,
                title: 'Facet Item',
                checked: true
            },
            {
                id: 5,
                title: 'Facet Item',
                checked: true
            },
            {
                id: 6,
                title: 'Facet Item',
                checked: true
            }
        ]
    };
},
methods: {
    uncheckAttributes() {
        this.attributes.forEach((item) => {
            item.checked = false;
        });
    }
}
};

</script>


<style lang="scss">
.asset-attribute-container {
    font-size: 14px;

}
.asset-attribute-title {
    display: flex;
  justify-content: space-between;
  color: #00a2ea;
  margin-bottom: 10px;
}
.clear-all-attrubutes-link {
    text-decoration: underline;
    cursor: pointer;
}

.asset-attributes-content {
    margin: 15px 20px;
}

.attribute-checkbox {
    width: 18px;
    height: 18px;
}

.attribute-selection-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 5px;
}

.attribute-selection-row input[type="checkbox"] {
accent-color: $blue-bg;
color: #fff;
}


.styled-checkbox {
    cursor: pointer;
    user-select: none;
    &.disallow {
        cursor: not-allowed;
    }
    &:hover input ~ .styled-checkbox-checkmark {
        background-color: $alabaster-dark;
    }
    input {
        position: absolute;
        opacity: 0;
        cursor: pointer;
        height: 0;
        width: 0;
        &:checked {
            & ~ .styled-checkbox-checkmark {
                background-color: $blue-btn;
                border-color: $blue-btn;
                &::after {
                    display: block;
                }
            }
        }
        &:disabled {
            cursor: not-allowed;
        }
    }
    .styled-checkbox-checkmark {
        position: relative;
        display: block;
        top: 0;
        left: 0;
        height: 19px;
        width: 19px;
        border: 2px solid;
        border-color: $gray;
        background-color: $white;
        transition: background-color 0.2s ease-in-out, border-color 0.2s ease-in-out;
        &::after {
            content: '';
            position: absolute;
            display: none;
            left: 5px;
            top: 1px;
            width: 6px;
            height: 11px;
            border: solid $white;
            border-width: 0 2px 2px 0;
            transform: rotate(45deg);
        }

    }
}

</style>