<script lang="ts">
  import Footer from "./lib/components/Footer.svelte";
  import Portfolio from "./lib/components/pages/Portfolio.svelte";
  import Tabs from "./lib/components/shared/Tabs.svelte";
  import Modals from "./lib/components/shared/Modals.svelte";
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
    <Modals />

    <div class="px-8 pb-12">
      <Tabs />
      <div class="px-8 pb-12">
        {#if tabState.active === "portfolio"}
          <Portfolio />
        {:else if tabState.active === "skills"}
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum sequi
            odio, aliquam sint beatae excepturi.
          </p>
        {:else if tabState.active === "certificate"}
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa quos
            porro at quae reiciendis amet! ipsum dolor sit amet consectetur
            adipisicing elit. Harum sequi odio, aliquam sint beatae excepturi.
          </p>
        {/if}
      </div>
      <Footer />
    </div>
  </div>
</div>
