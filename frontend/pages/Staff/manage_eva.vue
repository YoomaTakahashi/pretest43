<template>
    <v-app class="bg-style">
        <v-main >
            <v-container>
                <v-row justify="center" >
                    <v-col cols="12" md="12">
                        <page-header title="จัดการผู้รับการประเมิน" subtitle="จัดการข้อมูลผู้รับการประเมิน" icon="mdi-account-school"></page-header>

                        <v-alert v-if="danger" type="error" density="compact" variant="tonal" class="my-3">{{ danger }}</v-alert>

                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <div class="d-flex align-center">
                                    <v-avatar color="#647687" :icon="form.id_member ? 'mdi-pencil':'mdi-plus'" class="mx-2"></v-avatar>
                                    <div class="text-title-large font-weight-bold">{{ form.id_member ? 'แก้ไขข้อมูลผู้รับการประเมินผล':'เพิ่มข้อมูลผู้รับการประเมินผล' }}</div>
                                </div>
                                
                            </v-card-title>
                            <v-card-text>
                                <v-form class="mt-3" @submit.prevent="saveMember">
                                    <v-row>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="ชื่อ" v-model="form.fname" :error-messages="error.fname" variant="outlined" rounded="lg"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="นามสกุล" v-model="form.lname" :error-messages="error.lname" variant="outlined" rounded="lg"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="อีเมล" v-model="form.email" :error-messages="error.email" variant="outlined" rounded="lg" prepend-inner-icon="mdi-email"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="ชื่อผู้ใช้" v-model="form.username" :error-messages="error.username" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-circle"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="12">
                                            <v-text-field label="รหัสผ่าน" v-model="form.password" :error-messages="error.password" variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="12">
                                            <v-select label="ประเภทสมาชิก" v-model="form.role" :error-messages="error.role" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-group" :items="typeR"></v-select>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <center>
                                                <v-btn class="text-center ma-2" color="primary" type="submit" prepend-icon="mdi-content-save">{{form.id_member ? 'อัปเดต':'บันทึก'}}</v-btn>
                                                <v-btn class="text-center ma-2" color="error" variant="tonal" @click="reset()" prepend-icon="mdi-close">ยกเลิก</v-btn>
                                            </center>
                                        </v-col>
                                    </v-row>
                                </v-form>
                            </v-card-text>
                        </v-card>
                        <v-card rounded="xl" elevation="3" class="mt-3">
                            <div class="d-flex align-center ma-2">
                                <v-icon icon="mdi-account-school" class="mx-1"></v-icon>
                                <div class="text-title-large font-weight-bold">ผู้รับการประเมินผล</div>
                            </div>
                            <v-text-field class="ma-3" variant="outlined" label="ค้นหา" v-model="search"></v-text-field>
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">ชื่อ-สกุล</th>
                                        <th class="text-center">อีเมล</th>
                                        <th class="text-center">ชื่อผู้ใช้</th>
                                        <th class="text-center">สถานะการเปลียนรหัสผ่าน</th>
                                        <th class="text-center">จัดการ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_member">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                                        <td class="text-center">{{ items.email }}</td>
                                        <td class="text-center">{{ items.username }}</td>
                                        <td class="text-center">
                                            <v-btn class="ma-1" rounded="circle" :icon="icon(items.statusPw)" variant="tonal" :color="bg(items.statusPw)" size="small"></v-btn>
                                        </td>
                                        <td>
                                            <center>
                                                <v-btn rounded="circle" class="ma-1" icon="mdi-lock-reset" variant="tonal" color="info" size="small" @click="rePw(items)"></v-btn>
                                                <v-btn rounded="circle" class="ma-1" icon="mdi-pencil" variant="tonal" color="warning" size="small" @click="edit(items.id_member)"></v-btn>
                                                <v-btn rounded="circle" class="ma-1" icon="mdi-delete" variant="tonal" color="error" size="small" @click="del(items.id_member)"></v-btn>
                                            </center>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colspan="12" class="text-center text-body-medium text-medium-emphasis" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                    </tr>
                                </tbody>
                            </v-table>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
        </v-main>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const error = ref<Record<string,string>>({})
const pic_user = ref<File | null>(null)
const typeR = ['ผู้รับการประเมินผล']
const dataResult = ref([])
const show = ref(false)
const danger = ref('')
const search = ref('')
const form = ref({
    id_member:null,
    fname:'',
    lname:'',
    email:'',
    username:'',
    password:'',
    role:''
})
const reset = ()=>{
    form.value = {
        id_member:null,
        fname:'',
        lname:'',
        email:'',
        username:'',
        password:'',
        role:'' 
    }
    danger.value = ''
}

const token = import.meta.client ? localStorage.getItem('token'):null
const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i

function validate(){
    const f = form.value
    error.value = {}

    if(!f.fname.trim())error.value.fname = 'กรุณากรอกชื่อ'
    if(!f.lname.trim())error.value.lname = 'กรุณากรอกนามสกุล'
    if(!f.role.trim())error.value.role = 'กรุณาเลือกประเภทสมาชิก'
    if(!f.email.trim())error.value.email = 'กรุณากรอกอีเมล'
    else if(!emailRegex.test(f.email.trim()))error.value.email = 'กรุณากรอกอีเมลให้ถูกต้อง'

    if(!f.username.trim())error.value.username = 'กรุณากรอกชื่อผู้ใช้'
    else if(f.username.trim().length < 4)error.value.username = 'ชื่อผู้ใช้ต้องยาวอย่างน้อย 4 ตัวอักษร'

    if(!f.password){
        return Object.keys(error.value).length === 0
    }else{
        if(!f.password)error.value.password = 'กรุณากรอกรหัสผ่าน'
        else if(f.password.length < 6)error.value.password = 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'
    }
    

    

    return Object.keys(error.value).length === 0
}

const saveMember = async()=>{
    if(!validate())return
    const f = form.value
    const payload = {
        fname:f.fname,
        lname:f.lname,
        email:f.email,
        username:f.username,
        password:f.password,
        role:f.role,
        ...(f.password ? {password:f.password}:null)
    }
    try {
        f.id_member
        ? await axios.put(`${staff}/member/update/${f.id_member}`,payload,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/member/save`,{...payload,password:f.password},{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ดำเนินการสำเร็จ')
        await reset()
        await fetch()
        danger.value = ''
    } catch (err:any) {
        console.error("Error save",err);
        danger.value = err.response?.data?.message || 'จัดการข้อมูลไม่สำเร็จ'
        
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${staff}/member/showE`,{headers:{Authorization:`Bearer ${token}`}})
        dataResult.value = res.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = computed(()=>{
    if(!search.value)return dataResult.value
    const s = search.value.toLowerCase()

    return dataResult.value.filter((item:any)=>{
        return(
            item.username.toLowerCase().includes(s)
        )
    })
})

const edit = async(id_member:number)=>{
    try {
        const res = await axios.get(`${staff}/member/pick/${id_member}`,{headers:{Authorization:`Bearer ${token}`}})
        form.value = res.data
    } catch (error) {
        console.error("error get",error);
        
    }
}

const rePw = async(item:any)=>{
    if(!confirm(`ต้องการรีเซ็ตรหัสผ่านของ ${item.fname} ${item.lname} ใช่หรือไม่`))return
    try {
        const res = await axios.put(`${staff}/member/resetPw/${item.id_member}`,{},{headers:{Authorization:`Bearer ${token}`}})
        alert(`รีเซ็ตรหัสผ่านของ ${item.fname} ${item.lname} สำเร็จ รหัสผ่านชั่วคราวคือ ${res.data.tempPw}`)
        await reset()
        await fetch()
    } catch (error) {
        console.error("error resetPw",error);
        
    }
}

const del = async(id_member:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        await axios.delete(`${staff}/member/delete/${id_member}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("error delete",error);
        
    }
}

const bg = (status)=>{
    if(status === 'n')return 'error'
    if(status === 'y')return 'success'
}

const icon = (status)=>{
    if(status === 'n')return 'mdi-close-circle'
    if(status === 'y')return 'mdi-check-circle'
}

onMounted(fetch)
</script>

<style scoped>

</style>