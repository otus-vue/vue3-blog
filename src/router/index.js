import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import PostComment from '../components/PostComment.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        title: 'Home page',
      },
    },
    {
      path: '/th',
      redirect: { name: 'home' },
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/About.vue'),
    },
    {
      path: '/posts/:postId',
      name: 'post',
      component: () => import('../views/Post.vue'),
      children: [
        {
          path: 'comments/:commentId',
          component: () => import('../components/PostComment.vue'),
          name: 'post.comment',
          props: true,
        },
      ],
    },
  ],
  scrollBehavior: () => ({
    top: 0,
  }),
})

router.beforeEach(async (to, from) => {
  console.log(`going to `, to)
})

export default router
