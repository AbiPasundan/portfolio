<script lang="ts">
  import Footer from "./lib/components/Footer.svelte";
  import Portfolio from "./lib/components/pages/Portfolio.svelte";
  import Skills from "./lib/components/pages/Skills.svelte";
  import Certificate from "./lib/components/pages/Certificate.svelte";
  import Tabs from "./lib/components/shared/Tabs.svelte";
  import Header from "./lib/components/Header.svelte";
  import { tabState } from "./lib/tabState.svelte";
</script>

<div
  class="min-h-screen transition-colors duration-300 bg-page p-4 md:p-8 font-sans text-content"
>
  <div
    class="max-w-4xl mx-auto bg-card rounded-[2.5rem] shadow-xl overflow-hidden relative border border-border"
  >
    <Header />

    <main class="px-4 sm:px-8">
      <Tabs />
      <div class="px-2 sm:px-4 pb-12 space-y-12">
        <section
          id="panel-portfolio"
          aria-labelledby="heading-portfolio"
          hidden={tabState.active !== "all" && tabState.active !== "portfolio"}
        >
          <h2 id="heading-portfolio" class="text-xl font-bold mb-6 text-content">
            Projects
          </h2>
          <Portfolio />
        </section>
        <section
          id="panel-skills"
          aria-labelledby="heading-skills"
          hidden={tabState.active !== "all" && tabState.active !== "skills"}
        >
          <h2 id="heading-skills" class="text-xl font-bold mb-6 text-content">
            Skills
          </h2>
          <Skills />
        </section>
        <section
          id="panel-certificate"
          aria-labelledby="heading-certificate"
          hidden={tabState.active !== "all" && tabState.active !== "certificate"}
        >
          <h2 id="heading-certificate" class="text-xl font-bold mb-6 text-content">
            Certificates
          </h2>
          <Certificate />
        </section>
      </div>
    </main>
    <Footer />
  </div>
</div>
