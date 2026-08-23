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
      <div class="px-2 sm:px-4 pb-12">
        <div
          id="panel-portfolio"
          role="tabpanel"
          aria-labelledby="tab-portfolio"
          tabindex="0"
          hidden={tabState.active !== "portfolio"}
        >
          <h2 class="sr-only">Projects</h2>
          <Portfolio />
        </div>
        <div
          id="panel-skills"
          role="tabpanel"
          aria-labelledby="tab-skills"
          tabindex="0"
          hidden={tabState.active !== "skills"}
        >
          <h2 class="sr-only">Skills</h2>
          <Skills />
        </div>
        <div
          id="panel-certificate"
          role="tabpanel"
          aria-labelledby="tab-certificate"
          tabindex="0"
          hidden={tabState.active !== "certificate"}
        >
          <h2 class="sr-only">Certificates</h2>
          <Certificate />
        </div>
      </div>
    </main>
    <Footer />
  </div>
</div>
