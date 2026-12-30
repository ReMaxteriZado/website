import { createStore } from 'vuex'

// Import state file
import state from '@/store/state'
import mutations from '@/store/mutations'

export default createStore({
  state,
  mutations,
})
