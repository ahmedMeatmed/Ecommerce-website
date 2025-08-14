<template>
    <div class="container-fluid ">
        <div class="row g-4 m-1 border" style="border-radius: 15px;">
            <div class="col-12 col-lg-7 col-sm-12 p-0" style="height: fit-content;max-height: 40em;">
                <img :src=data.product.path class="w-100" alt="" style="height: 40em;">
            </div>
            <div class="col-12 col-lg-5 col-sm-12">
                <h1> {{data.product.title}} </h1>
                <small class="d-block">item id :{{data.product.id}}</small>
                <small >Dealer :{{data.product.dealer}}</small>
                <h3 class="mt-5 mb-1">Description</h3>
                <p>
                   {{ data.product.description }}
                </p>
                <hr>
                <h3>Price</h3>
                <span class="fs-1 me-5">{{Math.round(data.product.afterSale)}} $</span>
                <!-- <span class="fs-3"><del><i>{{Math.round(data.product.price)}} $</i></del></span> -->
                <h3 class="mt-5">Quantity</h3>
                <input type="number" placeholder="Enter quantity" class="rounded d-block" v-model="amount">
                <button class="btn btn-primary mt-5 w-75 p-2" @click="data.addToCart(data.product,amount)">ADD to Cart</button>
                <button v-if="deletingPrivelege(data.product.dealer)" class="btn btn-warning mt-1 w-75 p-1 mb-2" @click="deleting(data.product.id)">Delete Product</button>
            </div>
        </div>
        <h1>relative</h1>
        <Products />
    </div>
</template>
<script setup>
import { useDataStore } from '@/stores/dataStores';
import { onMounted, ref, watch,} from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Products from './Products.vue';
const data = useDataStore();
const route =useRoute();
const router =useRouter();
const amount = ref(1);
const deletingPrivelege = (dealer) => {
    return data.user.type === 1 || data.user.type === 3 || data.user.userName === dealer ? true : false;
        }
watch(()=> route.params.id ,()=>{
    data.getProduct();
})
onMounted(async()=>{
    data.getProduct();
    data.getProducts();
})
const deleting = (id)=>{
    data.deleteProduct(id)
    router.back();
}
</script>