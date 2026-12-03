<template>
    <v-app class="bg-style">
        <v-main >
            <v-container>
                <v-row justify="center" >
                    <v-col cols="12" md="12">
                        <page-header title="ตรวจสอบผลและยืนยัน" subtitle="ตรวจสอบคะแนนการประเมิน และ ยืนยันการประเมิน  " icon="mdi-file-document" color="#007fff"></page-header>
                        <v-card rounded="xl" elevation="3" class="mt-3">
                            <div class="d-flex align-center ma-2">
                                <v-icon icon="mdi-account-group" class="mx-1"></v-icon>
                                <div class="text-title-large font-weight-bold">รายชื่อผู้รับการประเมินผล</div>
                            </div>
                            <!-- <v-text-field class="ma-3" variant="outlined" label="ค้นหา" v-model="search"></v-text-field> -->
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">ชื่อ</th>
                                        <th class="text-center">นามสกุฃ</th>
                                        <th class="text-center">วันที่ออกแบบประเมิน</th>
                                        <th class="text-center">รอบการประเมิน</th>
                                        <th class="text-center">ตรวจสอบคะแนน</th>
                                        <th class="text-center">ยืนยันผล</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_eva">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ items.fname }}</td>
                                        <td class="text-center">{{ items.lname }}</td>
                                        <td class="text-center">{{ formatDate(items.day_eva) }}</td>
                                        <td class="text-center">
                                            {{ items.round_sys }}
                                        </td>
                                        <td>
                                            <center>
                                                <v-btn rounded="circle" class="ma-1" icon="mdi-magnify" variant="tonal" color="info" size="small" @click="check(items.id_eva)"></v-btn>
                                            </center>
                                        </td>
                                        <td>
                                            <center>
                                                <v-btn v-if="!items.signature" rounded="circle" class="ma-1" icon="mdi-pen" size="small" variant="tonal" color="info" @click="go(items.id_eva)"></v-btn>
                                                <v-btn v-else rounded="circle" class="ma-1" icon="mdi-eye" variant="tonal" size="small" color="green" @click="go(items.id_eva)"></v-btn>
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
import { api, commit, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'




const token = import.meta.client ? localStorage.getItem('token'):null




const fetch = async()=>{
    try {
        const res = await axios.get(`${commit}/check`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = ref([])

const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}




const go = (id_eva:number)=>{
    navigateTo({path:`/Committee/Signature/${id_eva}`})
}
const check = (id_eva:number)=>{
    navigateTo({path:`/Committee/Score_commit/${id_eva}`})
}


onMounted(fetch)
</script>

<style scoped>

</style>