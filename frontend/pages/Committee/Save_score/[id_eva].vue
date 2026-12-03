<template>
    <v-container>
        <PageHeader title="แบบประเมินผู้รับการประเมิน" subtitle="ใส่คะแนนประเมิน 1-4 และใส่ข้อเสนอแนะ" icon="mdi-clipboard-edit" color="#007fff"></PageHeader>

        <v-form v-if="user.status_commit === 'n'" @submit.prevent="saveScore">
            <v-card rounded="xl" elevation="4" class="pa-4 mb-4">
                <v-list-item :title="`${user.fname}-${user.lname}`" :subtitle="`รอบที่ ${user.round_sys} ปี ${user.year_sys}`" prepend-icon="mdi-account-circle"></v-list-item>
            </v-card>

            <v-card v-for="(topic,t) in topics" :key="topic.id_topic" elevation="5" rounded="xl" class="mt-4">
                <v-card-title class="py-4 bg-grey">{{ Number(t)+1 }}.{{ topic.name_topic }}</v-card-title>

                <v-card-text v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate">
                    <div class="text-title-medium ">{{ Number(t)+1 }}.{{ Number(i)+1 }}.{{ indicate.name_indicate }}</div>
                    <div class="text-body-medium">รายละเอียดตัวชี้วัด : {{ indicate.detail_indicate }}</div>
                    <v-chip variant="outlined" size="small" class="me-4 mb-4">น้ำหนักคะแนน : {{ indicate.point_indicate }}</v-chip>
                    <v-chip variant="outlined" size="small" class="me-2 mb-4" color="info">น้ำหนักคะแนน : {{ indicate.point_indicate }}</v-chip>
                    <v-alert density="compact" variant="tonal" class="mb-4" rounded="lg" >
                        <div>รายชื่อผู้รับการประเมินผล : {{ indicate.detail_eva ?? '-' }} </div>
                        <div class="">
                            ไฟล์เอกสาร :
                            <v-btn v-if="indicate.file_eva" rounded="circle" icon="mdi-eye" color="info" size="small" variant="tonal" @click="view(indicate.file_eva)"></v-btn>
                            <span v-else>-</span>
                        </div>
                    </v-alert>

                    <v-row>
                        <v-col cols="12" md="12">
                            <v-select v-if="indicate.check_indicate === 'y'" variant="outlined" rounded="lg" v-model="indicate.score" label="ใส่คะแนน1-4" :items="[1,2,3,4]"></v-select>
                            <v-text-field v-else variant="outlined" rounded="lg" v-model="indicate.score" label="ใส่คะแนน1-4" @input="indicate.score > 4 ? indicate.score = 4 :null" type="number" min="1"></v-text-field>       
                        </v-col>
                    </v-row>
                    <v-divider v-if="Number(i) < topic.indicates.length - 1"></v-divider>
                </v-card-text>
            </v-card>

            <v-card elevation="4" rounded="xl" class="pa-4 mt-4">
                <v-row>
                    <v-col cols="12" md="12">
                        <v-textarea label="ข้อเสนอแนะ (ถ้ามี)" variant="outlined" rounded="lg" v-model="detail_commit" hide-details auto-grow rows="2"></v-textarea>
                    </v-col>
                </v-row>
            </v-card>
            <div class="text-center mt-4">
                <v-btn color="#007fff" prepend-icon="mdi-content-save" type="submit">บันทึกคะแนน</v-btn>    
            </div>
        </v-form>
        <v-alert v-else-if="user.status_eva === 2 || user.status_eva === 3" type="success" color="green" variant="tonal" rounded="lg">ประเมินสำเร็จ</v-alert>
        <v-alert v-else type="error" variant="tonal" rounded="lg">ไม่มีแบบประเมิน</v-alert>
        <div class="text-center mt-4" v-if="user.status_eva === 2 || user.status_eva === 3">
                <v-btn color="blue-grey" variant="outlined" prepend-icon="mdi-arrow-left" to="/Committee/Check_confirm">ตรวจสอบคะแนน</v-btn>    
        </div>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { commit, eva,api } from '~/API/base';

const user = ref<any>({})
const detail_commit = ref('')
const topics = ref<any>([])
const id_eva = useRoute().params.id_eva
const view = (file:string)=>{
    const url = new URL (`/uploads/file_eva/${file}`,api).href
    window.open(url,'_blank')
}

const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${commit}/save/user/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        user.value  =  res.data
        const res2 = await axios.get(`${commit}/save/topic/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value  =  res2.data
    } catch (error) {
        console.error('Error get',error)
    }
}

onMounted(fetch)



const saveScore = async()=>{
    const token = localStorage.getItem('token')
    const formData = new FormData()
    const allScore = topics.value.flatMap((t:any)=>
        t.indicates.map((i:any)=>{
            return{
                id_topic:t.id_topic,
                id_indicate:i.id_indicate,
                score:i.score,
            }
        })
    )
    if(allScore.some((s:any)=> !s.score)){
        alert('กรุณากรอกคะแนนให้สมบูรณ์')
        return
    }
    formData.append('scores',JSON.stringify(allScore))
    const detail_commitTo = detail_commit.value && detail_commit.value.trim()
    formData.append('detail_commit',detail_commitTo)
    try {
        await axios.post(`${commit}/save/save/${id_eva}`,formData,{headers:{Authorization:`Bearer ${token}`}})
        alert('ประเมินสำเร็จ')
        fetch()
    } catch (error) {
        console.error('ERror get',error)
    }
}

</script>

<style scoped>

</style>