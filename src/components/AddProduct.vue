<script setup>
import { computed, onMounted, reactive } from 'vue';
import { useValidationStore } from '@/stores/validationStore';
import { useDataStore } from '@/stores/dataStores';
import CustomModal from './CustomModal.vue';

const validation = useValidationStore();
const data = useDataStore()


const titleValidation= computed(()=>{return (!validation.userName.test(form.title) && form.title)?   true :  0}) ;
const priceValidation= computed(()=>{return (!validation.price.test(form.price) && form.price)?   true :  0}) ;
const saleValidation= computed(()=>{return (!validation.sale.test(form.sale) && form.sale)?   true :  0}) ;
const pictureValidation = computed(()=>{return (!validation.url.test(form.path) && form.path)?   true :  0}) ;
const descriptionValidation = computed(()=>{return (!validation.description.test(form.description) && form.description)?   true :  0}) ;

const reset = computed(()=> data.reset )
const form = reactive({
    id:null,
    title:"",
    price:"",
    sale:"",
    description:"",
    category :"" ,
    path:"",
    dealer:""
})
function resetForm(){
    form.id=null,
    form.title="",
    form.price="",
    form.sale="",
    form.description="",
    form.category ="" ,
    form.path="",
    form.dealer=""
}
const handleSubmit = async()=>{
            
            if(validation.userName.test(form.title) && validation.price.test(form.price))
            {
                form.dealer = data.user.userName
                const success = await data.addProduct(form) // wait for API to finish
            if (success) { // only reset if request succeeded
            resetForm()
                        }}
        }
const savedProduct = ""

onMounted(()=>{
    data.getUser()
})
</script>
<template>
<div class="container-fluid">
    <CustomModal
            :reset="resetForm"
            message="Product Saved Succefully"
             />
        <div class="container h-100 mb-5">
            <form class="border w-50 m-auto p-2 mt-5 rounded-3" @submit.prevent="handleSubmit">

                <h1 class="text-center">ProductForm</h1>

                <div class="mb-3">
                    <label for="username" class="fw-semibold form-label">Title</label>
                    <input type="text" class="form-control" id="username" v-model="form.title">
                    <small v-if="titleValidation" class="text-danger">title must be between 3-16 characters without consecutive dots or underscores</small>
                </div>

                <div class="mb-3">
                    <label for="categorySelect" class="form-label fw-semibold form-label">Select Category</label>
                    <select 
                    id="categorySelect" 
                    class="form-select" 
                    v-model="form.category"
                    >
                    <optgroup label="Categories">
                        <option 
                        v-for="categorise in data.categorises" 
                        :key="categorise.id" 
                        :value="categorise.name"
                        >
                        {{ categorise.name }}
                        </option>
                    </optgroup>
                    </select>
                </div>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="fw-semibold form-label">Price</label>
                    <input type="number" class="form-control" id="exampleInputEmail1" v-model="form.price" >
                    <small v-if="priceValidation" class="text-danger">Please enter a valid price using only numbers (up to two decimal places).</small>

                </div>

                <div class="mb-3">
                    <label for="exampleInputPassword1" class="fw-semibold form-label">Sale %</label>
                    <input type="number" class="form-control" id="exampleInputPassword1" v-model="form.sale">
                    <small v-if="saleValidation" class="text-danger">Sale must be a number between 0 and 100.</small>
                </div>

                <div class="mb-3">
                    <label for="exampleInputPassword1" class="fw-semibold form-label">description</label>
                    <input type="text" class="form-control" id="exampleInputPassword1" v-model="form.description">
                    <small v-if="descriptionValidation" class="text-danger">Description must be 10–200 characters and can only include letters, numbers, spaces, and basic punctuation.</small>
                </div>

                <div class="mb-3">
                    <label for="exampleInputPassword1" class="fw-semibold form-label">Path Of Picture</label>
                    <input type="url" class="form-control" id="exampleInputPassword1" v-model="form.path">
                    <small v-if="pictureValidation" class="text-danger">Please enter a valid URL (e.g., https://example.com)</small>
                </div>


                <button type="submit" class="btn btn-primary">Submit</button>
            </form>
        </div>
    </div>
    </template>