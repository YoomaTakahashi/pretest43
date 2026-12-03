<template>
    <v-app class="bg-style">
        <v-main >
            <v-container>
                <v-row justify="center" >
                    <v-col cols="12" md="12">
                        <page-header title="สถานะการประเมินของกรรมการประเมิน" subtitle="ตรวจสอบสถานะการประเมินของกรรมการประเมิน" icon="mdi-progress-check"></page-header>

                        <v-card rounded="xl" elevation="3" class="pa-4 mb-3">
                            <v-list bg-color="transparent">
                                <v-list-item :title="`ผู้รับการประเมินผล: ${header.fname} ${header.lname}`" :subtitle="`รอบการประเมินที่: ${header.round_sys} / ปี: ${header.year_sys}`" prepend-icon="mdi-account-school" class="px-0"></v-list-item>
                            </v-list> 
                        </v-card>

                        <v-card rounded="xl" elevation="3" class="mt-3">
                            <div class="d-flex align-center ma-2">
                                <v-icon icon="mdi-progress-check" class="mx-1"></v-icon>
                                <div class="text-title-large font-weight-bold">สถานะการประเมินของกรรมการประเมิน</div>
                            </div>
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">กรรมการประเมิน</th>
                                        <th class="text-center">ตำแหน่ง</th>
                                        <th class="text-center">สถานะการประเมิน</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_commit">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                                        <td class="text-center">{{ items.level_commit }}</td>
                                        <td class="text-center">
                                            <v-btn class="ma-1" :prepend-icon="icon(items.status_commit)" variant="tonal" :color="bg(items.status_commit)" size="small">{{ items.status_commit === 'y' ? 'ประเมินสำเร็จ':'รอการประเมิน' }}</v-btn>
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
                <div class="d-flex align-center mt-4 no-p justify-center">
                    <v-btn class="text-center ma-2" color="#647687" variant="outlined" to="/Staff/status_commit" prepend-icon="mdi-arrow-left">ย้อนกลับ</v-btn>
                </div>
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
const result = ref([])
const header = ref([])
const search = ref('')
const form = ref({
    id_eva:null,
    id_member:'',
    id_sys:'',
    day_eva:''
})

const reset = ()=>{
    form.value = {
        id_eva:null,
        id_member:'',
        id_sys:'',
        day_eva:''
    }
}

const token = import.meta.client ? localStorage.getItem('token'):null
const id_eva = useRoute().params.id_eva


const fetch = async()=>{
    try {
        const res = await axios.get(`${staff}/commit/header/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        header.value = res.data
        const res3 = await axios.get(`${staff}/status/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res3.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}


const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const edit = async(item:any)=>{
    form.value = {...item}
}


const del = async(id_eva:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        await axios.delete(`${staff}/eva/delete/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("error delete",error);
        
    }
}

const go = (id_eva:number)=>{
    navigateTo({path:`/Staff/status2-${id_eva}`})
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