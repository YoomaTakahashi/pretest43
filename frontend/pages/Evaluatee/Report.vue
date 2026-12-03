<template>
    <v-container>
        <PageHeader title="รายงานผลการประเมิน" subtitle="คะแนนที่กรรมการประเมินและลายเซ็นการประเมิน" icon="mdi-magnify" color="#7d0c14"></PageHeader>

        <v-form v-if="user.status_eva === 3">

            <v-card v-for="(topic,t) in topics" :key="topic.id_topic" elevation="5" rounded="xl" class="mt-4">
                <v-card-title class="py-4 bg-grey">{{ Number(t)+1 }}.{{ topic.name_topic }}</v-card-title>

                <v-table hover>
                    <thead>
                        <tr>
                            <th class="text-center">ตัวชี้วัด</th>
                            <th class="text-center">รายละเอียดตัวชี้วัด</th>
                            <th class="text-center">น้ำหนักคะแนน</th>
                            <th class="text-center">คะแนนเต็ม</th>
                            <th class="text-center">คะแนนที่ได้</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate">
                            <td class="text-center">{{ indicate.name_indicate }}</td>
                            <td class="text-center">{{ indicate.detail_indicate }}</td>
                            <td class="text-center">{{ indicate.point_indicate }}</td>
                            <td class="text-center">{{ indicate.point_indicate*4 }}</td>
                            <td class="text-center">{{ avergae(indicate.id_indicate) }}</td>
                        </tr>
                    </tbody>
                </v-table>
            </v-card>
            <div class="text-end mt-4">
                <!-- <v-btn color="#7d0c14" prepend-icon="mdi-content-save" type="submit">บันทึกคะแนน</v-btn>     -->
                 <v-alert color="green" variant="flat" rounded="lg"><v-icon icon="mdi-trophy"/>คะแนนรวม : 
                    {{ ((user.total_commit)/3).toFixed(2) }} คะแนน
                </v-alert>
            </div>

            <v-card elevation="4" rounded="xl" class=" mt-4">
                <div class="text-title-medium font-weight-bold mb-4">
                    <v-row>
                        <v-col cols="12" md="4" v-for="commit in commits" :key="commit.id_commit" class="text-center">
                            <v-img v-if="commit.signature" :src="`http://localhost:3001/uploads/signature/${commit.signature}`" height="80" class="me-4"></v-img>
                            <div v-else class="text-medium-emphasis py-6">รอ {{ commit.level_commit }}ประเมิน</div>
                            <v-divider class="mb-2"></v-divider>
                            <div>{{ commit.fname }}-{{ commit.lname }}</div>
                            <div class="text-medium-emphasis">{{ commit.level_commit }}</div>
                        </v-col>
                    </v-row>
                </div>
            </v-card>
            <div class="text-center mt-4 no-p">
                <v-btn color="warning" prepend-icon="mdi-printer" @click="print()">พิมพ์</v-btn>    
            </div>
        </v-form>
        <v-alert v-else-if="user.status_eva === 2" type="warning" color="warning" variant="tonal" rounded="lg">รอกรรมการประเมิน</v-alert>
        <v-alert v-else-if="user.status_eva === 1" type="warning" color="warning" variant="tonal" rounded="lg">ยังไม่ได้ประเมินตนเอง</v-alert>
        <v-alert v-else type="error" variant="tonal" rounded="lg">ไม่มีแบบประเมิน</v-alert>
        <!-- <div class="text-center mt-4" v-if="user.status_eva === 2 || user.status_eva === 3">
                <v-btn color="blue-grey" variant="outlined" prepend-icon="mdi-arrow-left" to="/Evaluatee/Check_score">ย้อนหลับ</v-btn>    
        </div> -->
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { eva,api, commit } from '~/API/base';

const user = ref<any>({})
const topics = ref<any>([])
const scores = ref<any>([])
const commits = ref<any>([])

const avergae = (id:number)=>{
    const s = scores.value[id] || []
    return (((s.a ?? 0)+(s.b ?? 0)+(s.c ?? 0)))
}

const print = ()=>{
    window.print()
}

const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${eva}/selfeva/user`,{headers:{Authorization:`Bearer ${token}`}})
        user.value  =  res.data
        const res2 = await axios.get(`${eva}/selfeva/topic`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value  =  res2.data
        const res3 = await axios.get(`${eva}/score_commit/scores`,{headers:{Authorization:`Bearer ${token}`}})
        scores.value  =  res3.data
        const res4 = await axios.get(`${eva}/score_commit/commit`,{headers:{Authorization:`Bearer ${token}`}})
        commits.value  =  res4.data
    } catch (error) {
        console.error('Error get',error)
    }
}

onMounted(fetch)



</script>

<style scoped>
@media print {
    .v-app-bar,.v-btn,.no-p{
        display: none !important;
        margin: 0 !important;
        margin-top: 0 !important;
        padding: 0 !important;
        width: 0 !important;
    }
}
</style>