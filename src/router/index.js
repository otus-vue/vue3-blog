import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue'),
      alias: '/new_home'
    },
    {
      path: '/h',
      redirect: { name: 'home' },
      beforeEnter: (to, from, next) => {

      }
    },
    {
      path: '/a',
      redirect: { name: 'about' },
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/About.vue')
    },
    {
      path: '/posts/:postId',
      name: 'post',
      props: true,
      component: () => import('../views/Post.vue'),
      children: [
        {
          // /posts/:postId/comments/:commentId
          path: 'comments/:commentId',
          name: 'comment',
          props: true,
          component: () => import('../views/MyComment.vue')
        }
      ]
    }
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to, from, next) => {
  return next()
  // const jwt = null
  //
  // if (!jwt && to.name !== 'home'){
  //   return next({ name: 'home' })
  // }
  //
  // return next()
})

export default router
