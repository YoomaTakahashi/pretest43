<template>
    <v-container>
        <PageHeader title="ตรวจสอบคะแนนประเมิน" subtitle="ตรวจสอบคะแนนประเมินของผู้รับการประเมินและกรรมการประเมิน" icon="mdi-clipboard-search" color="#7d0c14"></PageHeader>

        <v-row>
            <v-col cols="12" md="6" v-for="m in menus" :key="m.to">
                <v-card  elevation="4" rounded="xl" :to="m.to" class="pa-5">
                    <div class="d-flex align-center">
                        <v-avatar :color="m.color" size="60" class="me-4">
                            <v-icon :icon="m.icon" size="32" class=""></v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-headline-small font-weight-bold">{{ m.title }}</div>
                            <div class="text-body-medium">{{ m.detail }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
const menus = [
    {title:'ผลการประเมินของผู้รับการประเมิน',detail:'คะแนนการประเมินและไฟล์เอกสารที่แนบ',icon:'mdi-account-school',color:'green',to:'/Evaluatee/Score_member'},
    {title:'ผลการประเมินของกรรมการประเมิน',detail:'คะแนนกรรมการประเมิน และ ข้อเสนอแนะ',icon:'mdi-account-star',color:'blue',to:'/Evaluatee/Score_commit'},
]
</script>

<style scoped>

</style>