export const defaultMainTemplate = `<template>
  <Demo1></Demo1>
</template>

<script setup>
import { VxeUI } from 'vxe-pc-ui'
import Demo1 from './Demo1.vue'

// main.js 全局默认参数
VxeUI.setConfig({
  // ... 
})

// 模拟 pinia 或 vuex 的用户路由权限数据
const userRouteMaps = {
  HomePage: true,
  UserManagePage: true,
  SystemManagePage: true
}
// 模拟 pinia 或 vuex 的用户无操作权限数据
const userBtnMaps = {
  AddUserBtn1: true,
  DeleteUserBtn1: true
}

VxeUI.setConfig({
  // 全局权限码控制方法
  permissionMethod ({ code }) {
    if (userRouteMaps[code]) {
      return {
        // 是否可视
        visible: true,
        // 是否禁用
        disabled: false
      }
    }
    if (userBtnMaps[code]) {
      return {
        // 是否可视
        visible: true,
        // 是否禁用
        disabled: true
      }
    }
    return {
      visible: false,
      disabled: false
    }
  }
})
</script>`
