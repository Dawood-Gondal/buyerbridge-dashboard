<template>
    <div class="pricing-calculator">
        <div class="iframe-wrapper">
            <iframe
                class="pricing-calculator-iframe"
                src="https://pricingcalculator.dealersunited.com/" />
        </div>
    </div>
</template>

<style lang="scss">
.pricing-calculator {
    position: relative;
    width: calc(100% + 48px);
    margin-left: -24px;
    margin-top: -48px;
    transform: translateY(24px);
    height: calc(100vh - 100px);
    overflow: auto;
}
.iframe-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
    padding-top: calc(100vh - 100px);
}
.pricing-calculator-iframe {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 100%;
    border: none;
}
</style>
