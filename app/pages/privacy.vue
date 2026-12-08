<script lang="ts" setup>
usePageSeo({
  title: "Privacy | Postproducties",
  description:
    "Deze site gebruikt geen cookies. Lees welke anonieme statistieken Postproducties bijhoudt met Umami, en wat er niet wordt opgeslagen.",
});
</script>

<template>
  <div class="p-4 lg:p-12 max-w-3xl">
    <!-- Nog aanvullen: naam en e-mailadres van de verantwoordelijke (verplicht volgens de AVG). -->
    <div class="prose">
      <h1>Privacy</h1>
      <p>
        Deze site gebruikt <strong>geen cookies</strong> en slaat niets op in je browser. Daarom zie
        je ook geen cookiemelding.
      </p>

      <h2>Wat ik bijhoud</h2>
      <p>
        Om te zien hoe de site gebruikt wordt, houd ik anonieme statistieken bij met
        <a href="https://umami.is" rel="noopener">Umami</a>. Daarbij wordt per bezoek vastgelegd:
      </p>
      <ul>
        <li>welke pagina's je bekijkt en hoe lang je blijft;</li>
        <li>via welke site of link je binnenkomt;</li>
        <li>het soort apparaat (mobiel, tablet of desktop), de browser en het besturingssysteem;</li>
        <li>het land, de regio en de stad, afgeleid uit je IP-adres;</li>
        <li>
          een paar handelingen op de site, zoals een video afspelen, een foto openen of een
          categorie kiezen.
        </li>
      </ul>

      <h2>Wat ik niet bijhoud</h2>
      <ul>
        <li>
          Je IP-adres wordt niet opgeslagen. Het wordt alleen gebruikt om je land en regio te
          bepalen en om een bezoek te herkennen met een anonieme code die regelmatig verandert.
        </li>
        <li>Er worden geen cookies of andere gegevens op je apparaat geplaatst.</li>
        <li>Ik kan je niet persoonlijk herkennen en volg je niet op andere sites.</li>
        <li>Ik deel of verkoop de gegevens niet en gebruik ze niet voor advertenties.</li>
      </ul>

      <h2>Bewaartermijn</h2>
      <p>De statistieken worden maximaal zes maanden bewaard en daarna verwijderd.</p>
    </div>
  </div>
</template>
