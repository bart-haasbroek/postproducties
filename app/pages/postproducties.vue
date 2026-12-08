<script lang="ts" setup>
usePageSeo({
  title: "Postproducties | Video's en animaties met een sterk verhaal",
  description:
    "Postproducties maakt video's en animaties waarin het verhaal centraal staat. Samen sparren, kritisch aanscherpen en pas tevreden zijn als de inhoud klopt.",
});
</script>

<template>
  <div>
    <header class="bg-brand text-white border-b-8 border-[#333]">
      <div class="max-w-5xl mx-auto px-6 py-14 lg:py-20 grid gap-8 md:grid-cols-[1fr_auto] items-center">
        <div>
          <h1 class="text-3xl lg:text-5xl font-semibold leading-tight">
            Een mooie video is mooi.<br />
            Een sterk verhaal blijft hangen.
          </h1>
          <p class="mt-6 text-lg lg:text-xl text-white/85 max-w-2xl">
            Bij Postproducties draait het niet alleen om hoe een video eruitziet, maar vooral om wat hij vertelt.
          </p>
        </div>
        <span class="logo-mask hidden md:block w-48 h-36 opacity-90" aria-hidden="true" />
      </div>
    </header>

    <div class="max-w-5xl mx-auto px-6 py-12 lg:py-16 space-y-16">
      <section class="grid gap-10 md:grid-cols-2">
        <div>
          <h2 class="text-2xl font-semibold text-[#333] pb-2 mb-4 border-b-4 border-brand inline-block">
            Inhoud boven effect
          </h2>
          <div class="prose">
            <p>
              Strakke beelden, een vlotte montage en mooie kleuren: dat hoort er gewoon bij. Maar een video die alleen
              mooi is, ben je na een paar seconden weer vergeten. Wat blijft hangen is een verhaal dat klopt.
            </p>
            <p>
              Daarom begin ik altijd bij de inhoud. Wat is de boodschap, voor wie is hij bedoeld en hoe breng je dat
              over op een manier die raakt? Pas als dat helder is, gaan we bouwen.
            </p>
          </div>
        </div>
        <div>
          <h2 class="text-2xl font-semibold text-[#333] pb-2 mb-4 border-b-4 border-brand inline-block">
            Niet tevreden met de eerste versie
          </h2>
          <div class="prose">
            <p>
              Een eerste opzet is precies dat: een eerste opzet. Ik neem geen genoegen met "het is wel goed". Ik kijk
              kritisch, probeer alternatieven en schaaf net zo lang tot het verhaal echt staat.
            </p>
            <p>
              Dat doe ik niet alleen. Samen sparren levert vaak de beste ideeën op. Jij kent je organisatie en je
              publiek het best, ik weet hoe je dat in beeld vertelt.
            </p>
          </div>
        </div>
      </section>


      <section class="bg-brand text-white p-8 lg:p-12 grid gap-6 md:grid-cols-[1fr_auto] items-center">
        <p class="text-xl lg:text-2xl font-semibold">
          Benieuwd wat ik maak?
        </p>
        <div class="flex flex-wrap gap-3">
          <NuxtLink
            to="/"
            @click="track('knop postproducties', { naar: 'video\'s' })"
            class="px-5 py-3 rounded-sm bg-white text-brand font-semibold hover:bg-[#333] hover:text-white transition-colors"
          >
            Bekijk video's
          </NuxtLink>
          <NuxtLink
            to="/animaties"
            @click="track('knop postproducties', { naar: 'animaties' })"
            class="px-5 py-3 rounded-sm border-2 border-white font-semibold hover:bg-white hover:text-brand transition-colors"
          >
            Bekijk animaties
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>
