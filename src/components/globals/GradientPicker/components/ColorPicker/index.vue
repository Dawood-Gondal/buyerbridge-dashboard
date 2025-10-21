<template>
    <div class="ui-color-picker">
        <Gradient
            v-if="isGradient"
            :reference="reference"
            :points="gradient.points"
            :type="gradient.type"
            :degree="gradient.degree"
            :on-change="onChange"
            :on-start-change="onStartChange"
            :on-end-change="onEndChange" />
    </div>
</template>

<script src="./script.js" />
<style src="../../index.scss" lang="scss" />