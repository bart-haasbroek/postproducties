<script lang="ts" setup>
usePageSeo({
  title: "Over mij | Postproducties – video-editor en animator",
  description:
    "Van stop-motionfilmpjes met de oude camera van mijn vader tot de opleiding Audio Visueel Vormgever en Animatie: lees waar mijn passie voor video-editing vandaan komt.",
  type: "profile",
});
</script>

<template>
  <div>
    <header class="overflow-hidden border-b-8 border-brand h-80">
      <ResponsiveImg
        name="website-banner"
        sizes="(min-width: 768px) calc(100vw - 150px), 100vw"
        class="h-full w-full object-cover"
        alt=""
        fetchpriority="high"
      />
    </header>

    <div
      class="grid grid-cols-1 md:grid-cols-[60%_40%] gap-6 p-4 lg:p-12 max-w-7xl mx-auto"
    >
      <div class="prose">
        <h1 class="sr-only">Over mij</h1>
        <p>
          Wat leuk dat je mijn werk aan het bekijken bent! Als je dit aan het
          lezen bent wil je vast wat meer horen over waar ik vandaan kom.
        </p>
        <p>
          Als kind was ik altijd al dol op film en fotografie. Vroeg deed ik
          altijd alsof mijn handen een camera waren. Mijn eerste camera was de
          oude camera van mijn vader, daar moesten nog bandjes in. Ik maakte dan
          het liefst stop-motions of reclame filmpjes. Als het bandje vol was
          moest ik terug spoelen en dan filmde ik er gewoon weer overheen.
        </p>
        <p>
          Mijn passie voor film werd daardoor alleen maar meer. En ik droomde er
          als kind dan ook van om filmregisseur te worden. Zo was ik een keer op
          vakantie met mijn ouders, broertje en zus in België. Ik had destijds
          een Nintendo DS met het spel “Big Brain Academy” een spel met kleine
          minigames, en aan het einde van de rondes komt er dan een beroep naar
          voren dat je het beste kan doen. Ik weet nog goed die dag dat het
          spelletje zei dat ik filmregisseur kon worden. Vol trots liet ik het
          aan mijn ouders zien.
        </p>
        <p>
          Ik bleef video’s maken, en toen ik in 2013 klaar was met de middelbare
          school ben ik gaan studeren op het Grafisch Lyceum Utrecht waar ik de
          opleiding Audio Visueel Vormgever en Animatie heb afgerond.
        </p>

        <p>
          Mijn passie heb ik inmiddels gevonden in het editen van video’s. En
          daar wil ik dan ook in door blijven gaan.
        </p>
      </div>
      <div>
        <ResponsiveImg
          name="Gia-2022-33-1536x1024"
          sizes="(min-width: 1280px) 500px, (min-width: 768px) 35vw, 100vw"
          class="rounded-sm border-2 overflow-hidden border-brand"
          loading="lazy"
          alt="Portretfoto"
        />
      </div>
    </div>
  </div>
</template>
