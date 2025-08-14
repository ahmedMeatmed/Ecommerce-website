import Products from "@/components/Products.vue";
import axios from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
export const useDataStore = defineStore('data',()=>{

    const route = useRoute();
    const router = useRouter();
    const categorises = ref([]);
    const products = ref([]);
    const product = ref({});
    const user = ref({});
    const dashboard = ref([]);
    const admins= ref([]);
    const pagination = ref([]);
    const slider = ref(0);
    const cart = ref([]);
    const items = ref(0);
    const stopSlider = ref(0);
    const reset = ref(0);
    

    const storeUsers = async(user)=>{
                let lastId="";
               // console.log(user)
        await axios.get('http://localhost:3000/users')
        .then(async(response)=>{
        { 
            if(response.data.length > 0)  {lastId = parseInt(response.data[response.data.length - 1].id)} 
            user.id = lastId + 1
            user.id = `${user.id}`
            await axios.post('http://localhost:3000/users',user)
            .then(()=>{
                if (route.fullPath == '/register' ) {
                // router.push('/');
                reset.value++;
            }
            })
            
        }
        })
        
    }

    const uniqueUser= async (user)=>{
        // console.log(user)

        await axios.get('http://localhost:3000/users')
        .then((response)=>{
            let uni = 0;
            for(let i=0; i < response.data.length ; i++){
                if (response.data[i].email == user.email){
                    uni = 1;
                    alert("this user is exist") 
                }
            }
            if (uni == 0) {
                storeUsers(user)

            } 
        })
    }

    const login = async(comUser)=>{
                await axios.get('http://localhost:3000/users')
        .then((response)=>{
            const user = response.data.find(
            user => user.email === comUser.email && user.password === comUser.password
        );
         if (user) {
            sessionStorage.setItem('userName', user.userName);
            sessionStorage.setItem('email', user.email);
            
            router.push("/home");
        } else {
            // alert("Credentials Not Matched");
            reset.value++
                        }
        })
        .catch((error)=>{
            console.log(error);
        })
        
        
    }

    const bridgedLogin = async(attenPath)=>{

        const userName = sessionStorage.getItem('userName')
        const email = sessionStorage.getItem('email')
        if (userName && email) {
        await axios.get('http://localhost:3000/users')
        .then((response)=>{
            
            for(let i=0; i < response.data.length ; i++){

                if (response.data[i].email === email && response.data[i].userName === userName){

                    return router.push(attenPath)
                }
            }
        })    
        }
        else{
            console.log('here')
            router.push('/');

        }
        
        
    }

    const getUser = async()=>{
        const email = sessionStorage.getItem('email')
        await axios.get(`http://localhost:3000/users?email=${email}`)
        .then((response)=>{
            user.value = response.data[0]
            // console.log(user.value);
        })
    }

    const logout = ()=>{
        sessionStorage.clear();
        cart.value=[]
        router.push("/");

    }

    const getCategorises = async()=>{
         await axios.get("http://localhost:3000/categorises")
         .then((response)=>{
            categorises.value = response.data
         })
         .catch((error)=>{
            console.log(error);
         })
         
        //  console.log(categorises.value);
    }

    const getCategorise = (category)=>{
        router.push(`/${category}/products`)
    }

    const getProducts = async()=>{
        const category = route.params.category;
        products.value = [];
       
        await axios.get(`http://localhost:3000/products?category=${category}`)
        .then((response) => {
            products.value = response.data
        // getPagination(products.value)

                    })
        .catch((error)=>{
            console.log(error)
        })

        getPagination()
        // console.log(products.value);
    }

    const goToProduct = (id) =>{
    router.push(`/${route.params.category}/${id}`)
}

    const getProduct = async() =>{

        const id = route.params.id
        
        await axios.get(`http://localhost:3000/products/${id}`)
        .then((response)=>{
            product.value = response.data
                })

        product.value['afterSale'] = product.value.price - (product.value.price * product.value.sale)

        // console.log(product.value);

        // return product
    }
    
    const getDashboard = async() =>{

        await axios.get("http://localhost:3000/products")
        .then((response)=>{
            dashboard.value['products'] = response.data.length
        })

        await axios.get(`http://localhost:3000/users?type=2`)
        .then((response)=>{
            dashboard.value['dealers'] = response.data.length
        })

        await axios.get(`http://localhost:3000/users?type=0`)
        .then((response)=>{
            dashboard.value['customers'] = response.data.length
        })

         await axios.get(`http://localhost:3000/users?type=3`)
        .then((response)=>{
            dashboard.value['admins'] = response.data.length
        })

        

        await axios.get("http://localhost:3000/categorises")
        .then((response)=>{
            dashboard.value['categories'] = response.data.length
        })

    }

    const getAdmins = async()=>{
        await axios.get(`http://localhost:3000/users?type=3`)
        .then((response)=>{
            admins.value = response.data
        })
    }

    const deleteAdmin = async(id)=>{
        await axios.delete(`http://localhost:3000/users/${id}`)
        .then(()=>{
            admins.value = admins.value.filter((admin) => admin.id != id)
        })
    }

    const addProduct = async(product) =>{
                await axios.get("http://localhost:3000/products")
        .then( async(response) =>{
            let lastId="";

            if(response.data.length > 0)  {lastId = parseInt(response.data[response.data.length - 1].id)} 

            product.id = lastId + 1

            product.id = `${product.id}`
            if (product.sale) {
                product.sale = product.sale / 100
            }else{ product.sale = 0 }
 
            await axios.post("http://localhost:3000/products",product)})
            .then(()=>{
                products.value = products.value.push(product);
                reset.value++
        }) 
    }

    const deleteProduct = async(id)=>{
        await axios.delete(`http://localhost:3000/products/${id}`)
        .then(()=>{
            products.value = products.value.filter((product) => product.id != id)
        })
    }

    const getPagination = () =>{
        // console.log(arr);
        pagination.value = [];
        let i = 0
         i = slider.value * 6

        let endOfLoop = i+6

        for( i ; i < endOfLoop ;i++){
            if (products.value[i]) {
                pagination.value.push(products.value[i]) 
            }else{ 
                stopSlider.value = 1
                break; }
        }
        // console.log(pagination.value);

    }

    const addToCart = (item,amount)=>{
        let prov =0
        let price = item.afterSale * amount
        item.amount = amount;
        // console.log("here")
        if (cart.value.length == 0) {
            items.value++
            item.price = price
            cart.value.push(item);
        }else{
            for (let i = 0; i < cart.value.length; i++) {
                if (cart.value[i].id == item.id ) {
                    prov = 0
                }else{
                    prov = 1
                }
            }
        }
        if (prov) {
            items.value++
            cart.value.push(item);
        }
        // console.log(cart.value);
        // console.log(items.value);
    }

    const deleteFromCart = (id)=>{
        cart.value = cart.value.filter((item)=> item.id != id)
        items.value--
    }

    

  return{
    uniqueUser,login,logout,bridgedLogin,
    categorises,getCategorises,getCategorise
    ,getProducts,products,getProduct,product,
    goToProduct,user,getUser,getDashboard,dashboard,
    getAdmins,admins,deleteAdmin,addProduct,deleteProduct,
    getPagination,slider,pagination,items,addToCart,cart,deleteFromCart,
    stopSlider,reset
}
})