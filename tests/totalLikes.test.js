const { totalLikes } = require('../utils/totalLikes')
const { test, describe } = require('node:test')
const assert = require('node:assert')
const { info, error } = require('../utils/loggers')
const favoriteBlog = require('../utils/for_testing').favoriteBlog
const mostBlogs = require('../utils/for_testing').mostBlogs
const mostLikes = require('../utils/for_testing').mostLikes

describe('total likes', () => {
  const listWithOneBlog = [
    {
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
    },
  ]
  const listwithEmptyblog = []

  const listWithMoreBlog = [
    {
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
    },
    {
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
    },
  ]

  test('when list has only one blog, equals the likes of that', () => {
    const result = totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('to empty list is zero', () => {
    const result = totalLikes(listwithEmptyblog)
    assert.strictEqual(result, 0)
  })

  test('of a bigger list is calculated right', () => {
    const result = totalLikes(listWithMoreBlog)
    info(listWithMoreBlog)
    assert.strictEqual(result, 10)
    info(result)
  })
  describe('favoriteBlog', function () {
    const blogs = [
      { title: 'Blog 1', author: 'Auteur 1', likes: 5 },
      { title: 'Blog 2', author: 'Auteur 2', likes: 10 },
      { title: 'Blog 3', author: 'Auteur 3', likes: 7 },
      { title: 'Blog 4', author: 'Auteur 4', likes: 10 },
    ]

    test('should return the blog with the most likes', function () {
      const result = favoriteBlog(blogs)
      assert.deepStrictEqual(result, {
        title: 'Blog 2',
        author: 'Auteur 2',
        likes: 10,
      })
    })

    test('should return the only blog in a single-item list', function () {
      const singleBlog = [
        { title: 'Blog unique', author: 'Auteur unique', likes: 3 },
      ]
      const result = favoriteBlog(singleBlog)
      assert.deepStrictEqual(result, {
        title: 'Blog unique',
        author: 'Auteur unique',
        likes: 3,
      })
    })

    test('should return null for an empty list', function () {
      const result = favoriteBlog([])
      assert.deepStrictEqual(result, null)
    })

    test('should return one of the blogs with the maximum likes when there are ties', function () {
      const result = favoriteBlog(blogs)
      const expectedBlogs = [
        { title: 'Blog 2', author: 'Auteur 2', likes: 10 },
        { title: 'Blog 4', author: 'Auteur 4', likes: 10 },
      ]
      assert.ok(
        expectedBlogs.some(
          (expected) =>
            expected.title === result.title &&
            expected.author === result.author &&
            expected.likes === result.likes
        )
      )
    })
  })

  describe('mostBlogs', function () {
    const blogs = [
      { title: 'Blog 1', author: 'Robert C. Martin', likes: 5 },
      { title: 'Blog 2', author: 'Martin Fowler', likes: 10 },
      { title: 'Blog 3', author: 'Robert C. Martin', likes: 7 },
      { title: 'Blog 4', author: 'Kent Beck', likes: 3 },
      { title: 'Blog 5', author: 'Robert C. Martin', likes: 2 },
    ]

    test('should return the author with the most blogs', function () {
      const result = mostBlogs(blogs)
      assert.deepStrictEqual(result, { author: 'Robert C. Martin', blogs: 3 })
    })

    test('should return the author of a single blog in a single-item list', function () {
      const singleBlog = [
        { title: 'Blog unique', author: 'Auteur unique', likes: 3 },
      ]
      const result = mostBlogs(singleBlog)
      assert.deepStrictEqual(result, { author: 'Auteur unique', blogs: 1 })
    })

    test('should return null for an empty list', function () {
      const result = mostBlogs([])
      assert.deepStrictEqual(result, null)
    })

    test('should return one of the authors with the maximum blogs when there are ties', function () {
      const tieBlogs = [
        { title: 'Blog 1', author: 'Robert C. Martin', likes: 5 },
        { title: 'Blog 2', author: 'Martin Fowler', likes: 10 },
        { title: 'Blog 3', author: 'Robert C. Martin', likes: 7 },
        { title: 'Blog 4', author: 'Martin Fowler', likes: 3 },
      ]
      const result = mostBlogs(tieBlogs)
      const expectedAuthors = [
        { author: 'Robert C. Martin', blogs: 2 },
        { author: 'Martin Fowler', blogs: 2 },
      ]
      assert.ok(
        expectedAuthors.some(
          (expected) =>
            expected.author === result.author && expected.blogs === result.blogs
        )
      )
    })
  })
  describe('mostLikes', function () {
    const blogs = [
      { title: 'Blog 1', author: 'Edsger W. Dijkstra', likes: 5 },
      { title: 'Blog 2', author: 'Martin Fowler', likes: 10 },
      { title: 'Blog 3', author: 'Edsger W. Dijkstra', likes: 12 },
      { title: 'Blog 4', author: 'Kent Beck', likes: 3 },
      { title: 'Blog 5', author: 'Edsger W. Dijkstra', likes: 0 },
    ]

    test('should return the author with the most total likes', function () {
      const result = mostLikes(blogs)
      assert.deepStrictEqual(result, {
        author: 'Edsger W. Dijkstra',
        likes: 17,
      })
    })

    test('should return the author of a single blog in a single-item list', function () {
      const singleBlog = [
        { title: 'Blog unique', author: 'Auteur unique', likes: 3 },
      ]
      const result = mostLikes(singleBlog)
      assert.deepStrictEqual(result, { author: 'Auteur unique', likes: 3 })
    })

    test('should return null for an empty list', function () {
      const result = mostLikes([])
      assert.deepStrictEqual(result, null)
    })

    test('should return one of the authors with the maximum total likes when there are ties', function () {
      const tieBlogs = [
        { title: 'Blog 1', author: 'Edsger W. Dijkstra', likes: 5 },
        { title: 'Blog 2', author: 'Martin Fowler', likes: 10 },
        { title: 'Blog 3', author: 'Edsger W. Dijkstra', likes: 5 },
        { title: 'Blog 4', author: 'Martin Fowler', likes: 0 },
      ]
      const result = mostLikes(tieBlogs)
      const expectedAuthors = [
        { author: 'Edsger W. Dijkstra', likes: 10 },
        { author: 'Martin Fowler', likes: 10 },
      ]
      assert.ok(
        expectedAuthors.some(
          (expected) =>
            expected.author === result.author && expected.likes === result.likes
        )
      )
    })
  })
})
