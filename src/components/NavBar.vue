<style scoped>
.nav-item:hover{
    background-color: darkgray;
    border-radius: 5px 5px 0 0;

}
.nav-link.active{
    background-color: rgb(164, 131, 255);
    border-radius: 5px 5px 0 0;
    font-weight: bolder;
}

</style>
<template>
    <nav class="navbar navbar-expand-lg bg-white pb-0">
            <div class="container-fluid">
                <router-link to="/home" class="navbar-brand">Store</router-link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">

                    <li class="nav-item" v-if="data.user.type == 1">
                        <router-link to="/dashboard" class="nav-link" aria-current="page" exact-active-class="active" >Dashboard</router-link>
                    </li>


                    <li class="nav-item">
                    <router-link to="/home" class="nav-link" aria-current="page" active-class="active" >Home</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/about"class="nav-link" aria-current="page" active-class="active">About</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/contact" class="nav-link" aria-current="page" active-class="active">Contact us</router-link>
                    </li>
                    <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Categories
                    </a>
                    <ul class="dropdown-menu">
                        <li v-for="categorise in data.categorises">
                            <a class="dropdown-item" href="#" @click="data.getCategorise(categorise.name)">
                                {{ categorise.name }}
                            </a>
                        </li>
                    </ul>
                    </li>

                    <li class="nav-item dropdown"  v-if="data.user.type == 1 || data.user.type == 2 || data.user.type == 3">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        ADD
                    </a>
                    <ul class="dropdown-menu">
                        <li class="nav-item" v-if="data.user.type == 1">
                        <router-link to="/addDealer" class="nav-link" aria-current="page" active-class="active">Add Dealer</router-link>
                        </li>

                        <li class="nav-item" v-if="data.user.type == 1">
                            <router-link to="/addAdmin" class="nav-link" aria-current="page" active-class="active">Add Admin</router-link>
                        </li>

                        <li class="nav-item" v-if="data.user.type == 2">
                            <router-link to="/addProduct" class="nav-link" aria-current="page" active-class="active">Add Product</router-link>
                        </li>
                    </ul>
                    </li> 
                    <li class=" dropdown ms-5">
                        <span class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <i class="bi bi-cart fs-4 p-0 m-0"></i>
                            <i v-if="data.items" :class = notifications></i>
                        </span>
                        <ul class="dropdown-menu">
                            <li class="p-1" style="max-height: 15%; overflow-y: scroll;">
                                <span 
                                class="dropdown-item p-2 border rounded d-block mb-1" 
                                v-for="item in data.cart"
                                @click="data.goToProduct(item.id)"
                                style="cursor: pointer;">
                                    <i class="bi bi-x-circle fs-5 text-end d-block" style="cursor: pointer;"@click="data.deleteFromCart(item.id)"></i>
                                    <span class="d-block">Title : {{ item.title }} 
                                    </span>
                                     <span class="d-block">Amount : {{ item.amount }} 
                                    </span>
                                    <span class="d-block">Price : {{ Math.round(item.price) }}</span>
                                </span>
                                <h5 v-if="data.items" class="mt-2 mb-0">Total : {{ Math.round(Total) }} </h5>
                            </li>
                        </ul>
                    </li>
                </ul>
                <ul class="navbar-nav mb-lg-0 me-5">
                    <li class=" dropdown">
                        <a class="nav-link dropdown-toggle w-50" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            {{userName}}
                        </a>
                        <ul class="dropdown-menu">
                            <li>
                                <a class="dropdown-item" @click="data.logout" href="#">
                                    logout
                                </a>
                            </li>
                        </ul>
                    </li>
                </ul>
                </div>
            </div>
    </nav>
</template>
<script setup>
import { useDataStore } from '@/stores/dataStores';
import { computed, onMounted, ref } from 'vue';
const userName = sessionStorage.getItem('userName');
const data =useDataStore();
const notifications = computed(() => {
  if (!data.items) return "";
  return `bi bi-${data.items}-circle-fill text-danger`;
});
const Total = computed(() => {
  return data.cart.reduce((sum, item) => sum + item.price, 0);
});


onMounted(()=>{
        data.getUser()
})
</script>