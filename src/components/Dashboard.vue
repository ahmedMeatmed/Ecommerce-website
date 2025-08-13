<template>
    <div class="container border rounded mt-2">

        <h1>Dashboard</h1>
        <div class="row gx-2">
            

             <div class=" m-auto mt-1 col-4  p-3 rounded">
                <div class="card-body">
                    <h2 class="card-title w-100 bg-secondary text-light text-center rounded ">NO.OF Customers</h2>
                    <p class="card-text text-center " style="font-size: 72px;">
                        {{ data.dashboard.customers }}
                    </p>
                </div>
            </div>

             <div class=" m-auto mt-1 col-4  p-3 rounded">
                <div class="card-body">
                    <h2 class="card-title w-100 bg-secondary text-light text-center rounded ">NO.OF Dealers</h2>
                    <p class="card-text text-center " style="font-size: 72px;">
                        {{ data.dashboard.dealers }}
                    </p>
                </div>
            </div>

             <div class=" m-auto mt-1 col-4  p-3 rounded">
                <div class="card-body">
                    <h2 class="card-title w-100 bg-secondary text-light text-center rounded ">NO.OF Products</h2>
                    <p class="card-text text-center " style="font-size: 72px;">
                        {{ data.dashboard.products }}
                    </p>
                </div>
            </div>

             <div class=" m-auto mt-1 col-4  p-3 rounded">
                <div class="card-body">
                    <h2 class="card-title w-100 bg-secondary text-light text-center rounded ">Categories</h2>
                    <p class="card-text text-center " style="font-size: 72px;">
                        {{ data.dashboard.categories }}
                    </p>
                </div>
            </div>

             <div class=" m-auto mt-1 col-4  p-3 rounded">
                <div class="card-body">
                    <h2 class="card-title w-100 bg-secondary text-light text-center rounded ">NO.OF Admins</h2>
                    <router-link to="/admins" style="text-decoration: none;">
                        <p class="card-text text-center " style="font-size: 72px;">
                        {{ data.dashboard.admins }}
                        </p>
                    </router-link>
                    
                </div>
            </div>
        </div>
        
    </div>
</template>
<script setup>
import { useDataStore } from '@/stores/dataStores';
import { onMounted } from 'vue';
const data =useDataStore()
onMounted(()=>{
    data.getDashboard()
})
</script>