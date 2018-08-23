<template>
  <div>
    <controls></controls>
    <gameMap></gameMap>
  </div>
</template>

<script>
import { db } from '../firebase'
import Controls from '../components/Controls'
import gameMap from '../components/Map'

export default {
  name: 'Home',
  components: {
    Controls,
    gameMap,
  },
}
</script>

<style>

</style>
