export default defineNuxtRouteMiddleware((to)=>{
    if(!import.meta.client)return
    const must = localStorage.getItem('statusPw')
    if(must && to.path.startsWith('/Evaluatee') && to.path !== '/Evaluatee/ChangePw'){
        return navigateTo('/Evaluatee/ChangePw')
    }
})