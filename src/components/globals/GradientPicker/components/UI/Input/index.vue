<template>
    <div :class="`input-field ${classes}`">
        <div class="input-container">
            <input
                :class="`${type}-input input`"
                :value="value"
                @focus="onFocus"
                @blur="onBlur"
                @input="$emit('input', $event)">
        </div>
        <div class="label">
            {{ label }}
        </div>
    </div>
</template>

<script src="./script.js" />

<style src="./index.scss" lang="scss" />
