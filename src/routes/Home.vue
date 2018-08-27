<template>
  <div>
    <controls></controls>
    <gameMap></gameMap>
  </div>
</template>

<script>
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
