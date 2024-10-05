import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import MyComment from "@/views/MyComment.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      props: {
        header: 'props header'
      },
      alias: '/home'
    },
    {
      path: '/prefix',
      children: [
        {
          path: 'about',
          name: 'about',
          // route level code-splitting
          // this generates a separate chunk (About.[hash].js) for this route
          // which is lazy-loaded when the route is visited.
          component: () => import('../views/About.vue')
        },
      ]
    },
    {
      path: '/a',
      redirect: {
        name: 'about'
      }
    },
    {
      path: '/posts/:postId',
      name: 'post',
      props: true,
      component: () => import('../views/Post.vue'),
      children: [{
        path: 'comment/:commentId',
        name: 'comment',
        component: MyComment
      }]
    },
    {
      path: '/login',
      name: 'login',
      component: MyComment,
      props: {
        commentId: 'Login'
      }
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from) => {
  const jwt = 'asd'
  if (!jwt && to.name !== 'login') {
    return { name: 'login' }
  }

  if (jwt && to.name === 'login') {
    return { name: 'home' }
  }
})

export default router
