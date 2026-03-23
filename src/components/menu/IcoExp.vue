<template>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 3H19V21L17.9682 20.1156C17.2193 19.4737 16.1141 19.4737 15.3651 20.1156L14.3333 21L13.3016 20.1156C12.5526 19.4737 11.4474 19.4737 10.6984 20.1156L9.66667 21L8.63492 20.1156C7.88594 19.4737 6.78073 19.4737 6.03175 20.1156L5 21V3Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M15 7L9 7" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M15 11L9 11" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M15 15L11 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    </svg>
</template>
  
<script>

    export default {
        name: "MenuIcon",
        props: {
            isActive: {
                type: Boolean,
                default: false
            },
            defaultColor: {
                type: String,
                default:`var(--color-white-fixed)`
            },
            activeColor: {
                type: String,
                default:`var(--color-primary)`
            }
            
        },
        components: {},
        //data() {},
        computed: {
            isTopMenu() {
                return this.$store.state.common.isTopMenu
            },
            themeColor() {
                return this.$store.state.common.themeColor
            },
        },
        created() {
            
        },
        methods: {}
        
    }
</script>
  