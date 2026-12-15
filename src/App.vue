<script setup lang="ts">
import { facts, eras, guild, roles, earlier, education, links } from './data'

// Built at click time so the address is not sitting in the page source for scrapers.
const writeMail = () => { location.href = 'mailto:' + ['p.lipp', 'web.de'].join('@') }
</script>

<template>
  <main>
    <header class="hero">
      <p class="who">
        Patricia Lipp, Berlin
      </p>
      <h1>Three decades of building software, now with AI in the loop.</h1>
      <p class="lead">
        Senior Software Engineer in Berlin. Java and Spring Boot at the core, Vue 3 on the front, cloud automation around it, and a habit of learning each new stack as it starts to matter.
      </p>
      <p class="actions">
        <button
          class="btn"
          type="button"
          @click="writeMail"
        >
          Write me an email
        </button>
        <a
          v-for="l in links"
          :key="l.label"
          :href="l.href"
          rel="noopener"
        >{{ l.label }}</a>
      </p>
    </header>

    <dl class="facts">
      <div
        v-for="f in facts"
        :key="f.value"
      >
        <dt>{{ f.value }}</dt>
        <dd>{{ f.label }}</dd>
      </div>
    </dl>

    <section aria-labelledby="stack">
      <h2 id="stack">
        Always on the current stack
      </h2>
      <ol class="stack">
        <li
          v-for="l in eras"
          :key="l.years"
        >
          <strong>{{ l.years }}</strong>
          <span>{{ l.tech }}</span>
          <small>{{ l.where }}</small>
        </li>
      </ol>
    </section>

    <section aria-labelledby="ai">
      <h2 id="ai">
        AI in development
      </h2>
      <article class="role">
        <header>
          <h3>{{ guild.title }}</h3>
          <p>{{ guild.period }}</p>
        </header>
        <p>{{ guild.summary }}</p>
        <ul>
          <li
            v-for="p in guild.points"
            :key="p"
          >
            {{ p }}
          </li>
        </ul>
      </article>
    </section>

    <section aria-labelledby="work">
      <h2 id="work">
        Experience
      </h2>
      <article
        v-for="r in roles"
        :key="r.company"
        class="role"
      >
        <header>
          <h3>
            <a
              :href="r.url"
              rel="noopener"
            >{{ r.company }}</a>
          </h3>
          <p>{{ r.title }}, {{ r.period }}</p>
        </header>
        <p>{{ r.summary }}</p>
        <ul>
          <li
            v-for="p in r.points"
            :key="p"
          >
            {{ p }}
          </li>
        </ul>
      </article>
    </section>

    <section aria-labelledby="earlier">
      <h2 id="earlier">
        Earlier career
      </h2>
      <dl class="earlier">
        <div
          v-for="e in earlier"
          :key="e.years"
        >
          <dt>{{ e.years }}</dt>
          <dd><strong>{{ e.company }}</strong>, {{ e.what }}</dd>
        </div>
      </dl>
    </section>

    <section aria-labelledby="edu">
      <h2 id="edu">
        Education
      </h2>
      <ul class="edu">
        <li
          v-for="e in education"
          :key="e.what"
        >
          <strong>{{ e.what }}</strong>, {{ e.where }}, {{ e.years }}
        </li>
      </ul>
    </section>

    <footer>
      <p>Outside of work I'm on a bike, rollerblades or my feet in Berlin's parks and forests. Indoors I read historical novels and follow what's new in Java and web development.</p>
    </footer>
  </main>
</template>
