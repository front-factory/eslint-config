<script setup lang="ts">
import {
    ref,
    computed,
    watch,
    onMounted
} from 'vue';

import type { User } from './types';

const props = withDefaults(defineProps<{
    users: User[];
    title?: string;
    pageSize?: number;
}>(), {
    title: 'Users',
    pageSize: 10
});

const emit = defineEmits<{
    (event: 'select', user: User): void;
    (event: 'refresh'): void;
}>();

const search = ref('');
const page = ref(1);
const loading = ref(false);
const selected = ref<User | null>(null);

const filtered = computed(() => props.users.filter(user => user.name.toLowerCase().includes(search.value.toLowerCase())));
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / props.pageSize)));
const visible = computed(() => filtered.value.slice((page.value - 1) * props.pageSize, page.value * props.pageSize));

watch(search, () => {
    page.value = 1;
});

function select(user: User) {
    selected.value = user;
    emit('select', user);
}

async function refresh() {
    loading.value = true;

    try {
        emit('refresh');
    } finally {
        loading.value = false;
    }
}

onMounted(() => {
    refresh();
});
</script>

<template>
    <section
        class="user-list"
        :class="{ 'is-loading': loading, 'has-selection': selected !== null }"
    >
        <header><h2>{{ title }}</h2><span class="count">{{ filtered.length }} users</span></header>
        <input
            v-model="search"
            type="search"
            placeholder="Search"
            @keydown.enter="refresh"
        >
        <p v-if="loading">
            Loading…
        </p>
        <p
            v-else-if="filtered.length === 0"
            class="empty"
        >
            No user found for "{{ search }}"
        </p>
        <ul v-else>
            <li
                v-for="user in visible"
                :key="user.id"
                :class="['user', { active: selected?.id === user.id }]"
                @click="select(user)"
            >
                <slot
                    name="user"
                    :user="user"
                >
                    {{ user.name }} <small v-if="user.email">({{ user.email }})</small>
                </slot>
            </li>
        </ul>
        <footer>
            <button
                type="button"
                :disabled="page <= 1"
                @click="page--"
            >
                Previous
            </button>
            <span>{{ page }} / {{ pages }}</span>
            <button
                type="button"
                :disabled="page >= pages"
                @click="page++"
            >
                Next
            </button>
            <BaseButton
                variant="primary"
                size="small"
                icon="refresh"
                :loading="loading"
                @click="refresh"
            />
        </footer>
    </section>
</template>

<style scoped>
.user-list { display: grid; gap: 1rem; }
.active { font-weight: bold; }
</style>
