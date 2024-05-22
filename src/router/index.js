import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Contact from "@/views/Contact.vue";
import Post from "@/views/Post.vue";
import Comment from "@/views/Comment.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      alias: '/home'
    },
    {
      path: '/a',
      redirect: '/about'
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
      path: '/post/:postId',
      children: [
        {
          path: '',
          component: Post,
          name: 'post',
        },
        {
          path: 'comment/:commentId/:sdf(.*)*',
          component: Comment,
          props: true,
          name: 'post.comment'
        }
      ],
      props: true,
    },
    {
      path: '/:role',
      children: [
        {
          path: 'login',
        },
        {
          path: 'profile'
        }
      ]
    },
    {
      path: '/contacts',
      name: 'contacts',
      component: Contact,
    }
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.onError((e) => console.error(e));

export default router
