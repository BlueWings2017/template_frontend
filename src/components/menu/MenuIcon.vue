<template>
    <template v-if="this.iconType === 'store'">
        <!-- 내매장 -->
        <IcoStore 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'customer'">
        <!-- 고객 -->
        <IcoCustomer 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'sale'">
        <!-- 영업 -->
        <IcoSale 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'reserve'">
        <!-- 예약 -->
        <IcoReserve 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'emp'">
        <!-- 직원 -->
        <IcoEmp 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'order'">
        <!-- 주문 -->
        <IcoOrder 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'exp'">
        <!-- 지출관리 -->
        <IcoExp 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'hoSale'">
        <!-- 매출 -->
        <IcoHoSale 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'anal'">
        <!-- 분석 -->
        <IcoAnal 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'location'">
        <!-- 지점 -->
        <IcoLocation 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'prod'">
        <!-- 설정 -->
        <IcoProd 
            :isActive="this.isActive"
        />
    </template>
    <template v-else-if="this.iconType === 'board'">
        <!-- 고객센터 -->
        <IcoBoard 
            :isActive="this.isActive"
        />
    </template>
    <template v-else>
        <!-- 기타 -->
        <IconSetting 
            :isActive="this.isActive"
        />
    </template>
</template>
  
<script>
    import IconSetting from "@/components/menu/IconSetting.vue";
    import IcoStore from "@/components/menu/IcoStore.vue";
    import IcoCustomer from "@/components/menu/IcoCustomer.vue";
    import IcoSale from "@/components/menu/IcoSale.vue";
    import IcoReserve from "@/components/menu/IcoReserve.vue";
    import IcoEmp from "@/components/menu/IcoEmp.vue";
    import IcoOrder from "@/components/menu/IcoOrder.vue";
    import IcoExp from "@/components/menu/IcoExp.vue";
    import IcoHoSale from "@/components/menu/IcoHoSale.vue";
    import IcoAnal from "@/components/menu/IcoAnal.vue";
    import IcoLocation from "@/components/menu/IcoLocation.vue";
    import IcoProd from "@/components/menu/IcoProd.vue";
    import IcoBoard from "@/components/menu/IcoBoard.vue";
    export default {
        name: "MenuIcon",
        props: {
            iconType: {
                type: String,
                default:'prod'
            },
            isActive: {
                type: Boolean,
                default: false
            }
        },
        components: {IconSetting,IcoStore,IcoCustomer,IcoSale,IcoReserve,IcoEmp,IcoOrder,IcoExp,IcoHoSale,IcoAnal,IcoLocation,IcoProd,IcoBoard},
        //data() {},
        computed: {
            themeColor() {
                return this.$store.state.common.themeColor
            },
        },
        created() {
            
        },
        methods: {

        }
    }
</script>
  