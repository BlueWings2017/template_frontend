<template>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.7187 9.20645L7.96246 4.6377" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M20.5 15.6883V8.03676C20.4997 7.70131 20.4122 7.37185 20.2465 7.08143C20.0807 6.79101 19.8424 6.54984 19.5556 6.38211L12.9444 2.55633C12.6573 2.38844 12.3316 2.30005 12 2.30005C11.6684 2.30005 11.3427 2.38844 11.0556 2.55633L4.44444 6.38211C4.15758 6.54984 3.91931 6.79101 3.75355 7.08143C3.58778 7.37185 3.50034 7.70131 3.5 8.03676V15.6883C3.50034 16.0238 3.58778 16.3532 3.75355 16.6437C3.91931 16.9341 4.15758 17.1753 4.44444 17.343L11.0556 21.1688C11.3427 21.3367 11.6684 21.425 12 21.425C12.3316 21.425 12.6573 21.3367 12.9444 21.1688L19.5556 17.343C19.8424 17.1753 20.0807 16.9341 20.2465 16.6437C20.4122 16.3532 20.4997 16.0238 20.5 15.6883Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M4.5625 7.61255L12 11.8625L19.4375 7.61255" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
    <path d="M12 21.425V11.8625" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" :style="{ stroke: isActive ? activeColor : defaultColor }"/>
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
  