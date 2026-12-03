<template>
    <v-container>
        <PageHeader title="หน้าหลักฝ่ายบุคลากร" subtitle="แสดงผลข้อมูลเชิงสถิติ" icon="mdi-view-dashboard"></PageHeader>

        <v-row>
            <v-col cols="12" md="4" v-for="b in box" :key="b">
                <v-card elevation="4" rounded="xl" :color="b.color" variant="tonal" class="pa-4" >
                    <div class="d-flex align-center" >
                        <v-avatar :color="b.color" size="56" class="me-3">
                            <v-icon :icon="b.icon" color="white" size="28"></v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-body-medium">{{ b.title }}</div>
                            <div class="text-headline-large font-weight-bold">{{ b.value }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>

        <v-row>
            <v-col cols="12" md="4" v-for="b in box2" :key="b">
                <v-card elevation="4" rounded="xl" :color="b.color" variant="tonal" class="pa-4" >
                    <div class="d-flex align-center" >
                        <v-avatar :color="b.color" size="56" class="me-3">
                            <v-icon :icon="b.icon" color="white" size="28"></v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-body-medium">{{ b.title }}</div>
                            <div class="text-headline-large font-weight-bold">{{ b.value }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>

        <v-card rounded="xl" elevation="3" class="mt-3">
            <div class="d-flex align-center ma-2">
                <v-icon icon="mdi-progress-check" class="mx-1"></v-icon>
                <div class="text-title-large font-weight-bold">สถานะการประเมินของผู้รับการประเมินผล</div>
            </div>
            <v-table hover>
                <thead>
                    <tr>
                        <th class="text-center">ลำดับ</th>
                        <th class="text-center">ผู้รับการประเมินผล</th>
                        <th class="text-center">รอบการประเมิน</th>
                        <th class="text-center">วันที่ออกแบบประเมิน</th>
                        <th class="text-center">สถานะการประเมิน</th>
                        <!-- <th class="text-center">รายละเอียด</th> -->
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(items,index) in result" :key="items.id_eva">
                        <td class="text-center">{{ index+1 }}</td>
                        <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                        <td class="text-center">รอบการประเมินที่: {{ items.round_sys }} / ปี: {{ items.year_sys }}</td>
                        <td class="text-center">{{ formatDate(items.day_eva) }}</td>
                        <td class="text-center">
                            <v-btn class="ma-1" :prepend-icon="icon(items.status_eva)" variant="tonal" :color="bg(items.status_eva)" size="small">{{ items.status_eva === 1 ? 'รอการประเมินตนเอง':items.status_eva === 2 ? 'รอกรรมการประเมิน':'ประเมินสำเร็จ' }}</v-btn>
                        </td>
                        <!-- <td>
                            <center>
                                <v-btn rounded="circle" class="ma-1" icon="mdi-magnify" variant="tonal" color="info" size="small" @click="go(items.id_eva)"></v-btn>
                            </center>
                        </td> -->
                    </tr>
                    <tr>
                        <td colspan="12" class="text-center text-body-medium text-medium-emphasis" v-if="result.length === 0">ไม่พบข้อมูล</td>
                    </tr>
                </tbody>
            </v-table>
        </v-card>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { api, eva, staff } from '~/API/base';

const box = ref([])
const box2 = ref([])
const result = ref([])



const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${api}/dash/staff`,{headers:{Authorization:`Bearer ${token}`}})
        box.value = res.data.box
        box2.value = res.data.box2
        const res2 = await axios.get(`${staff}/eva/show`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res2.data
    } catch (error) {
        console.error('Error get',error)
    }
}

const bg = (status)=>{
    if(status === 1)return 'error'
    if(status === 2)return 'warning'
    if(status === 3)return 'success'
}

const icon = (status)=>{
    if(status === 1)return 'mdi-close-circle'
    if(status === 2)return 'mdi-clock-alert'
    if(status === 3)return 'mdi-check-circle'
}

const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

onMounted(fetch)
</script>

<style scoped>

</style>