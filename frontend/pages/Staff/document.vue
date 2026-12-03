<template>
    <v-app class="bg-style">
        <v-main >
            <v-container>
                <v-row justify="center" >
                    <v-col cols="12" md="12">
                        <page-header title="เอกสารหรือคู่มือแบบประเมิน" subtitle="ออกเอกสารหรือคู่มือประกอบการประเมิน" icon="mdi-file-document"></page-header>

                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <div class="d-flex align-center">
                                    <v-avatar color="#647687" icon="mdi-plus" class="mx-2"></v-avatar>
                                    <div class="text-title-large font-weight-bold">เพิ่มเอกสารหรือคู่มือการประเมิน</div>
                                </div>
                                
                            </v-card-title>
                            <v-card-text>
                                <v-form class="mt-3" @submit.prevent="saveMember">
                                    <v-row>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="ชื่อเอกสาร" v-model="name_doc" :error-messages="error.name_doc" variant="outlined" rounded="lg"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-file-input label="เอกสาร" v-model="file" :error-messages="error.file" variant="outlined" rounded="lg" accept=".pdf , .docx" hint="รองรับเฉพาะไฟล์ PDF หรือ DOCX ขนาดไม่เกิน 10MB" persistent-hint></v-file-input>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <center>
                                                <v-btn class="text-center ma-2" color="primary" type="submit" prepend-icon="mdi-content-save">บันทึก</v-btn>
                                                <v-btn class="text-center ma-2" color="error" variant="tonal" @click="reset()" prepend-icon="mdi-close">ยกเลิก</v-btn>
                                            </center>
                                        </v-col>
                                    </v-row>
                                </v-form>
                            </v-card-text>
                        </v-card>
                        <v-card rounded="xl" elevation="3" class="mt-3">
                            <div class="d-flex align-center ma-2">
                                <v-icon icon="mdi-file-document" class="mx-1"></v-icon>
                                <div class="text-title-large font-weight-bold">เอกสารหรือคู่มือแบบประเมิน</div>
                            </div>
                            <v-text-field class="ma-3" variant="outlined" label="ค้นหา" v-model="search"></v-text-field>
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">ชื่อเอกสาร</th>
                                        <th class="text-center">วันที่ออกเอกสาร</th>
                                        <th class="text-center">เอกสาร</th>
                                        <th class="text-center">จัดการ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_doc">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ items.name_doc }}</td>
                                        <td class="text-center">{{ formatDate(items.day_doc) }}</td>
                                        <td class="text-center">
                                            <v-btn rounded="circle" class="ma-1" size="small" icon="mdi-magnify" variant="tonal" color="info" @click="view(items.file)"></v-btn>
                                        </td>
                                        <td>
                                            <center>
                                                <v-btn rounded="circle" class="ma-1" icon="mdi-delete" variant="tonal" color="error" size="small" @click="del(items.id_doc)"></v-btn>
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
const file = ref<File | null>(null)
const dataResult = ref([])
const search = ref('')
const name_doc = ref('')

const reset = ()=>{
    name_doc.value = ''
    file.value = null
}

const token = import.meta.client ? localStorage.getItem('token'):null

function validate(){
    error.value = {}
    const maxSize = 10*1024*1024

    if(!name_doc.value.trim())error.value.name_doc = 'กรุณากรอกชื่อเอกสาร'
    if(!file.value)error.value.file = 'กรุณาเลือกไฟล์เอกสาร'
    else if(file.value?.size > maxSize)error.value.file = 'ไฟล์มีขนาดเกิน 10MB'

    return Object.keys(error.value).length === 0
}

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('name_doc',name_doc.value)
    formdata.append('file',file.value!)
    try {
        await axios.post(`${staff}/doc/save`,formdata,{headers:{Authorization:`Bearer ${token}`}})
        alert('ดำเนินการสำเร็จ')
        await reset()
        await fetch()
    } catch (error) {
        console.error("Error save",error);
        
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${staff}/doc/show`,{headers:{Authorization:`Bearer ${token}`}})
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
            item.name_doc.toLowerCase().includes(s)
        )
    })
})

const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}




const del = async(id_doc:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        await axios.delete(`${staff}/doc/delete/${id_doc}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("error delete",error);
        
    }
}

const view = (filename:string)=>{
    const url = new URL(`/uploads/document/${filename}`,api).href
    window.open(url,'_blank')
}

onMounted(fetch)
</script>

<style scoped>

</style>