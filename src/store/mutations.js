export default {
  setLoaded(state, loaded) {
    state.loaded = loaded
  },
  setReadMore(state, show) {
    state.readMore = show
  },
  setReadMoreIndex(state, index) {
    if (!state.readMore || !Array.isArray(state.readMore.items) || state.readMore.items.length === 0) {
      return
    }
    const total = state.readMore.items.length
    state.readMore.currentIndex = ((index % total) + total) % total
  },
}
