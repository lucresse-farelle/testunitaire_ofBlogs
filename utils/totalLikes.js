const totalLikes = (blogs) => {
  return blogs.reduce((sum, item) => sum + (item.likes || 0), 0)
}

module.exports = {
  totalLikes,
}
