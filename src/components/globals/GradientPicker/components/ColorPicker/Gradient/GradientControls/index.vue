<template>
    <div class="gradient-controls">
        <div class="gradient-type">
            <div :class="`gradient-type-item-container ${type === 'solid' ? 'active' : ''}`">
                <div
                    :class="`gradient-type-item solid-color`"
                    @click="() => changeGradientControl({ type: 'solid' })" />
            </div>
            <div :class="`gradient-type-item-container ${type === 'linear' ? 'active' : ''}`">
                <div
                    :class="`gradient-type-item liner-gradient`"
                    @click="() => changeGradientControl({ type: 'linear' })" />
            </div>
            <div :class="`gradient-type-item-container ${type === 'radial' ? 'active' : ''}`">
                <div
                    :class="`gradient-type-item radial-gradient`"
                    @click="() => changeGradientControl({ type: 'radial' })" />
            </div>
        </div>
    </div>
</template>

<script src="./script.js" />
