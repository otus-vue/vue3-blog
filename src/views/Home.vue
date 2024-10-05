<template>
  <PageTemplate>
    <template #header>
      <PageHeader bg-image="/img/home-bg.jpg" @click="goToAbout">
        <template #header> {{ header }}<br> Clean Blog </template>
        <template #subheader> A Blog Theme by Start Bootstrap </template>
      </PageHeader>
    </template>

    <template #main>
      <div class="container">
        <div class="row">
          <div class="col-lg-8 col-md-10 mx-auto">
            <div class="post-preview">
              <a href="post.html">
                <h2 class="post-title">
                  Man must explore, and this is exploration at its greatest
                </h2>
                <h3 class="post-subtitle">
                  Problems look mighty small from 150 miles up
                </h3>
              </a>
              <p class="post-meta">
                Posted by
                <a href="#">Start Bootstrap</a>
                on September 24, 2019
              </p>
            </div>
            <hr />
            <div class="post-preview">
              <a href="post.html">
                <h2 class="post-title">
                  I believe every human has a finite number of heartbeats. I
                  don't intend to waste any of mine.
                </h2>
              </a>
              <p class="post-meta">
                Posted by
                <a href="#">Start Bootstrap</a>
                on September 18, 2019
              </p>
            </div>
            <hr />
            <div class="post-preview">
              <a href="post.html">
                <h2 class="post-title">
                  Science has not yet mastered prophecy
                </h2>
                <h3 class="post-subtitle">
                  We predict too much for the next year and yet far too little
                  for the next ten.
                </h3>
              </a>
              <p class="post-meta">
                Posted by
                <a href="#">Start Bootstrap</a>
                on August 24, 2019
              </p>
            </div>
            <hr />
            <div class="post-preview">
              <a href="post.html">
                <h2 class="post-title">Failure is not an option</h2>
                <h3 class="post-subtitle">
                  Many say exploration is part of our destiny, but it’s actually
                  our duty to future generations.
                </h3>
              </a>
              <p class="post-meta">
                Posted by
                <a href="#">Start Bootstrap</a>
                on July 8, 2019
              </p>
            </div>
            <hr />
            <!-- Pager -->
            <div class="clearfix">
              <a class="btn btn-primary float-right" href="#"
                >Older Posts &rarr;</a
              >
            </div>
          </div>
        </div>
      </div>
    </template>
  </PageTemplate>
</template>

<script setup>
import PageTemplate from "./general/PageTemplate.vue";
import PageHeader from "./general/PageHeader.vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";

const route = useRoute()

const props = defineProps(['header'])

console.log(`route`, route)

// onBeforeRouteLeave(() => {
//   return '/posts/1/comment/2';//{ name: 'comment', params: { postId: '1', commentId: '2' } };
// })
</script>
