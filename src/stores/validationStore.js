import { defineStore } from "pinia";

export const useValidationStore = defineStore('validation' , ()=>{

    const userName= /^(?=.{3,16}$)(?![_.])(?!.*[_.]{2})[a-zA-Z0-9._]+(?<![_.])$/;
    
    const email = /^[\w.-]+@[\w.-]+\.\w{2,}$/;

    const password = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/;

    const price = /^\d+(\.\d{1,2})?$/;

    const sale = /^(100(\.0{1,2})?|[0-9]?\d(\.\d{1,2})?)$/;

    const url = /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/

    const description = /^[A-Za-z0-9\s.,'’"()&-]{10,200}$/


    return{
        userName,email,password,price,url,sale,description
    }

})