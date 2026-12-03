<template>
    <v-app>
        <v-main>
            <v-container>

            
                <v-row>
                    <v-col cols="12" md="12">
                        <PageHeader title="การสำรองข้อมูล" subtitle="เลือกตารางในฐานข้อมูลพร้อมดาวน์โหลดเป็นไฟล์ SQL" icon="mdi-database"></PageHeader>
                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <div class="d-flex align-center">
                                    <v-avatar color="#647687" icon="mdi-database" class="mx-2"></v-avatar>
                                    <div class="text-title-large font-weight-bold">สำรองข้อมูล</div>
                                </div>
                            </v-card-title>
                            <v-card-text>
                                <div class="d-flex align-center">
                                    <span>ตารางทั้งหมด {{ tables.length }} | เลือกแล้ว {{ selected.length }}</span>
                                    <v-spacer/>
                                    <v-btn variant="text" color="primary" :disabled="!tables.length" @click="toggleAll">
                                        {{ Allselect ? 'ล้างการเลือก':'เลือกทั้งหมด' }}
                                    </v-btn>
                                    <v-btn variant="tonal" color="primary" @click="loadTable" prepend-icon="mdi-refresh">โหลดใหม่</v-btn>
                                </div>

                                <v-alert v-if="error" type="error" variant="tonal" class="mt-4">{{ error }}</v-alert>

                                <v-row class="mt-2">
                                    <v-col v-for="t in tables" :key="t.name" cols="12" md="6">
                                        <v-checkbox v-model="selected" :value="t.name" :label="t.name" color="primary" hide-details></v-checkbox>
                                    </v-col>
                                </v-row>

                                <v-divider class="my-4"></v-divider>

                                <v-btn color="primary" prepend-icon="mdi-download" :loading="loading" :disabled="!selected.length" @click="backup">สำรองข้อมูล</v-btn>
                            </v-card-text>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
            
        </v-main>
    </v-app>
</template>

<script setup lang="ts">
import axios, { all } from 'axios';
import { staff } from '~/API/base';
import PageHeader from '~/components/PageHeader.vue';

const tables = ref<{name:string}[]>([])
const selected=  ref<string[]>([])
const loading = ref(false)
const error = ref('')

const Allselect = computed(()=> selected.value.length > 0 && selected.value.length === tables.value.length)

const token = import.meta.client ? localStorage.getItem('token'):null

const loadTable = async()=>{
    try {
        const res = await axios.get(`${staff}/backup/show`,{headers:{Authorization:`Bearer ${token}`}})
        tables.value = res.data
        selected.value = []
    } catch (err:any) {
        console.error(err);
        error.value = 'ไม่สามารถโหลดตารางได้'
    }
}

const toggleAll = ()=>{
    selected.value = Allselect.value ? [] : tables.value.map((t)=>(t.name))
}

const backup = async()=>{
    error.value = ''
    loading.value = true
    try {
        const res = await axios.post(`${staff}/backup/save`,{tables:selected.value},{headers:{Authorization:`Bearer ${token}`},responseType:'blob'})
        const link = document.createElement('a')
        link.href = URL.createObjectURL(res.data)
        link.download = 'database-backup.sql'
        link.click()
        URL.revokeObjectURL(link.href)
    } catch (err:any) {
        console.error(err)
        error.value = 'ไม่สามารถสำรองข้อมูลได้'
    }finally{
        loading.value = false
    }
}

onMounted(loadTable)

</script>

<style scoped>

</style>