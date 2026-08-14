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

    <div class="px-4 sm:px-8 pb-12">
      <Tabs />
      <div class="px-2 sm:px-4 pb-12">
        {#if tabState.active === "portfolio"}
          <Portfolio />
        {:else if tabState.active === "skills"}
          <Skills />
        {:else if tabState.active === "certificate"}
          <Certificate />
        {/if}
      </div>
      <Footer />
    </div>
  </div>
</div>
