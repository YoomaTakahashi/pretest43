<template>
    <v-container>
        <PageHeader title="ผลการประเมินกรรมการประเมิน" subtitle="คะแนนที่กรรมการประเมินและข้อเสนอแนะ" icon="mdi-magnify" color="#7d0c14"></PageHeader>

        <v-form v-if="user.status_eva === 2 || user.status_eva === 3">
            <v-card rounded="xl" elevation="4" class="pa-4 mb-4">
                <v-list-item :title="`${user.fname}-${user.lname}`" :subtitle="`รอบที่ ${user.round_sys} ปี ${user.year_sys}`" prepend-icon="mdi-account-circle"></v-list-item>
            </v-card>

            <v-card v-for="(topic,t) in topics" :key="topic.id_topic" elevation="5" rounded="xl" class="mt-4">
                <v-card-title class="py-4 bg-grey">{{ Number(t)+1 }}.{{ topic.name_topic }}</v-card-title>

                <v-table hover>
                    <thead>
                        <tr>
                            <th class="text-center">ตัวชี้วัด</th>
                            <th class="text-center">รายละเอียดตัวชี้วัด</th>
                            <th class="text-center">น้ำหนักคะแนน</th>
                            <th class="text-center">คะแนนเต็ม</th>
                            <th class="text-center">ประธาน</th>
                            <th class="text-center">กรรมการ</th>
                            <th class="text-center">เลขา</th>
                            <th class="text-center">คะแนนที่ได้</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate">
                            <td class="text-center">{{ indicate.name_indicate }}</td>
                            <td class="text-center">{{ indicate.detail_indicate }}</td>
                            <td class="text-center">{{ indicate.point_indicate }}</td>
                            <td class="text-center">{{ indicate.point_indicate*4 }}</td>
                            <td class="text-center">{{ scores[indicate.id_indicate]?. a ?? 'รอประธานประเมิน' }}</td>
                            <td class="text-center">{{ scores[indicate.id_indicate]?. b ?? 'รอกรรมการประเมิน' }}</td>
                            <td class="text-center">{{ scores[indicate.id_indicate]?. c ?? 'รอเลขาประเมิน' }}</td>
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
                <v-card-title class="pa-4">
                    <v-icon icon="mdi-comment-text" color="error"></v-icon>
                    ข้อเสนอแนะของกรรมการ
                </v-card-title>
                <v-list>
                    <v-list-item v-for="commit in commits" :key="commit.id_commit" :title="commit.level_commit" :subtitle="commit.detail_commit || 'รอการประเมิน'" prepend-icon="mdi-account-star"></v-list-item>
                </v-list>
            </v-card>
        </v-form>
        <!-- <v-alert v-else-if="user.status_eva === 2" type="warning" color="warning" variant="tonal" rounded="lg">รอกรรมการประเมิน</v-alert> -->
        <v-alert v-else-if="user.status_eva === 1" type="warning" color="warning" variant="tonal" rounded="lg">ยังไม่ได้ประเมินตนเอง</v-alert>
        <v-alert v-else type="error" variant="tonal" rounded="lg">ไม่มีแบบประเมิน</v-alert>
        <div class="text-center mt-4" v-if="user.status_eva === 2 || user.status_eva === 3">
                <v-btn color="blue-grey" variant="outlined" prepend-icon="mdi-arrow-left" to="/Staff/score_commitList">ย้อนหลับ</v-btn>    
        </div>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { eva,api, staff } from '~/API/base';

const user = ref<any>({})
const topics = ref<any>([])
const scores = ref<any>([])
const commits = ref<any>([])

const avergae = (id:number)=>{
    const s = scores.value[id] || []
    return (((s.a ?? 0)+(s.b ?? 0)+(s.c ?? 0)))
}

const id_eva = useRoute().params.id_eva

const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${staff}/score_member/user/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        user.value  =  res.data
        const res2 = await axios.get(`${staff}/score_commit/topic/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value  =  res2.data
        const res3 = await axios.get(`${staff}/score_commit/scores/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        scores.value  =  res3.data
        const res4 = await axios.get(`${staff}/score_commit/commit/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        commits.value  =  res4.data
    } catch (error) {
        console.error('Error get',error)
    }
}

onMounted(fetch)



</script>

<style scoped>

</style>