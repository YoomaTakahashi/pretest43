<template>
    <v-app class="bg-style">
        <v-main >
            <v-container>
                <v-row justify="center" >
                    <v-col cols="12" md="12">
                        <page-header title="ยืนยันการประเมิน" subtitle="ยืนยันการประเมินโดยการแนบลายเซ็นของท่าน" icon="mdi-file-document" color="#007fff"></page-header>

                        <v-card  rounded="xl" elevation="3">
                            <!-- <v-card-title>
                                <v-avatar color="#647687" icon="mdi-plus" class="mx-2"></v-avatar>
                                <div class="text-title-large font-weight-bold">เพิ่มลายเซ็นของท่าน</div>
                            </v-card-title> -->
                            <v-card-text>
                                <v-form v-if="!result.signature" class="mt-3" @submit.prevent="saveMember">
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <v-file-input label="เอกสาร" v-model="file" :error-messages="error.file" variant="outlined" rounded="lg" accept=".png , .jpg" hint="รองรับเฉพาะไฟล์ PNG หรือ JPG ขนาดไม่เกิน 10MB" persistent-hint></v-file-input>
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
                                <v-card v-else rounded="xl" elevation="3" class="mt-3">
                                    <div class="d-flex align-center ma-2">
                                        <v-icon icon="mdi-file-document" class="mx-1"></v-icon>
                                        <div class="text-title-large font-weight-bold">ลายเซ็นการประเมิน</div>
                                    </div>
                                    <!-- <v-text-field class="ma-3" variant="outlined" label="ค้นหา" v-model="search"></v-text-field> -->
                                    <v-table hover>
                                        <thead>
                                            <tr>
                                                <th class="text-center">ลำดับ</th>
                                                <th class="text-center">ชื่อเอกสาร</th>
                                                <!-- <th class="text-center">วันที่ออกเอกสาร</th> -->
                                                <th class="text-center">เอกสาร</th>
                                                <!-- <th class="text-center">จัดการ</th> -->
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr >
                                                <td class="text-center">{{ 1 }}</td>
                                                <td class="text-center">{{ result.signature }}</td>
                                                <!-- <td class="text-center">{{ formatDate(items.day_doc) }}</td> -->
                                                <td>
                                                    <center>
                                                        <v-btn rounded="circle" class="ma-1" icon="mdi-magnify" variant="tonal" color="info" size="small" @click="view(result.signature)"></v-btn>
                                                        <v-btn rounded="circle" class="ma-1" icon="mdi-delete" variant="tonal" color="error" size="small" @click="del()"></v-btn>
                                                    </center>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan="12" class="text-center text-body-medium text-medium-emphasis" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                            </tr>
                                        </tbody>
                                    </v-table>
                                </v-card>
                            </v-card-text>
                        </v-card>
                        
                    </v-col>
                </v-row>
            </v-container>
        </v-main>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff,commit } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const error = ref<Record<string,string>>({})
const file = ref<File | null>(null)
const dataResult = ref([])
const search = ref('')
const name_doc = ref('')

const reset = ()=>{
    file.value = null
}

const token = import.meta.client ? localStorage.getItem('token'):null

function validate(){
    error.value = {}
    const maxSize = 10*1024*1024

    if(!file.value)error.value.file = 'กรุณาเลือกไฟล์เอกสาร'
    else if(file.value?.size > maxSize)error.value.file = 'ไฟล์มีขนาดเกิน 10MB'

    return Object.keys(error.value).length === 0
}
const id_eva = useRoute().params.id_eva

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('file',file.value!)
    try {
        await axios.post(`${commit}/signature/save/${id_eva}`,formdata,{headers:{Authorization:`Bearer ${token}`}})
        alert('ดำเนินการสำเร็จ')
        await reset()
        await fetch()
    } catch (error) {
        console.error("Error save",error);
        
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${commit}/signature/show/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = ref([])






const del = async()=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        await axios.delete(`${commit}/signature/delete/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("error delete",error);
        
    }
}

const view = (filename:string)=>{
    const url = new URL(`/uploads/signature/${filename}`,api).href
    window.open(url,'_blank')
}

onMounted(fetch)
</script>

<style scoped>

</style>