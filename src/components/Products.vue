<style scoped> 
.buy{
    cursor: pointer;
}
.card img{
    cursor: pointer;
}
.card img:hover{
    opacity: .7;
}
i{
    cursor: pointer;
}
</style>
<template>
    <div class="row g-0">
        <div 
        v-for="product in data.pagination"
        class="card col-12 col-lg-4 col-md-6 col-sm-12 my-2" >
            <div>
                <img 
                :src=product.path
                class="card-img-top" alt="..."
                @click="
                data.goToProduct(product.id)"
                style="height: 18em;"
                >
            </div>
            
            <div class="card-body">
                <p class="card-text m-1">
                    <h4 v-if="product.sale" class="badge bg-danger w-50 m-0 p-1 rounded-1 m-1 d-block fs-2">Sale {{ getSale(product.sale) }}%</h4>
                    <span  class=" m-0 p-1 rounded-1 m-1 fs-2">{{ afterSale(product.price,product.sale) }} $</span>
                    <span v-show="product.sale" class=" m-0 p-1 rounded-1 m-1 fs-4"><i><del>{{ product.price }}</del></i> $</span>
                    <h3 class="buy bg-primary text-light m-0 p-1 rounded-1 m-1 text-center w-75 m-auto"
                    @click="data.goToProduct(product.id)">Buy</h3>
                    <h3 class="buy bg-warning p-0 rounded-1 m-1 text-center w-75 m-auto mt-1"
                    v-if="deletingPrivelege(product.dealer)"
                    @click="deleteProduct(product.id)">Delete</h3>
                </p>
            </div>
        </div>
        <div class="text-center">
            <i class="bi bi-arrow-left-circle-fill fs-1 d-inline mx-5" @click="decreaseSlider()"></i>
            <span>page : {{data.slider + 1}}</span>
            <i class="bi bi-arrow-right-circle-fill fs-1 d-inline mx-5" @click="increseSlider()"></i>
        </div>
    </div>

    <Footer />
</template>
<script setup>
import Footer from './Footer.vue';
import { useDataStore } from '@/stores/dataStores';
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const data = useDataStore();
const getSale = (sale)=>{ return Math.round(sale * 100)}
const afterSale =(price,sale)=>{
return Math.round(price - (sale * price))
}

const increseSlider = ()=>{
    // console.log("increase");
    if (!data.stopSlider) {
        data.slider++ 
    }
}
const decreaseSlider = ()=>{
    // console.log("decrease");

    if(data.slider != 0){
        if (data.stopSlider == 1) {
            data.stopSlider = 0
        }
        data.slider--
    }
}

const deletingPrivelege = (dealer) => {
    return data.user.type === 1 || data.user.type === 3 || data.user.userName === dealer ? true : false;
        }

const deleteProduct = (id)=>{
    data.deleteProduct(id)
}
watch(()=> route.params.category ,()=>{
    data.getProducts();
})
watch(()=>data.slider,()=>{
    data.getPagination(data.products);
})
onMounted(async()=>{
    await data.getProducts();
    data.getPagination(data.products);
})


</script>