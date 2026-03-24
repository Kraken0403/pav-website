<template>
  <svg
    v-bind="attrs"
    viewBox="0 0 720 960"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    preserveAspectRatio="xMidYMid slice"
  >
    <template v-if="scene === 'private-cinema'">
      <defs>
        <linearGradient :id="assetId('bg')" x1="78" y1="70" x2="630" y2="906" gradientUnits="userSpaceOnUse">
          <stop stop-color="#0B0D12" />
          <stop offset="1" stop-color="#1C202A" />
        </linearGradient>
        <linearGradient :id="assetId('screen')" x1="140" y1="150" x2="580" y2="400" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFF6EA" />
          <stop offset="0.52" stop-color="#FFD4B1" />
          <stop offset="1" stop-color="#FF7300" />
        </linearGradient>
      </defs>

      <rect width="720" height="960" :fill="`url(#${assetId('bg')})`" />
      <circle cx="590" cy="168" r="150" fill="white" fill-opacity="0.05" />
      <rect x="54" y="58" width="612" height="844" rx="42" fill="#12161E" stroke="white" stroke-opacity="0.06" />
      <rect x="120" y="130" width="480" height="284" rx="26" fill="#E9EEF4" />
      <rect x="144" y="154" width="432" height="236" rx="20" :fill="`url(#${assetId('screen')})`" />
      <rect x="92" y="220" width="20" height="188" rx="10" fill="#2A2F39" />
      <rect x="608" y="220" width="20" height="188" rx="10" fill="#2A2F39" />
      <rect x="84" y="252" width="36" height="112" rx="18" fill="#101319" />
      <rect x="600" y="252" width="36" height="112" rx="18" fill="#101319" />
      <circle cx="360" cy="106" r="10" fill="#FF7300" fill-opacity="0.7" />
      <circle cx="300" cy="106" r="6" fill="white" fill-opacity="0.35" />
      <circle cx="420" cy="106" r="6" fill="white" fill-opacity="0.35" />
      <rect x="172" y="604" width="150" height="122" rx="28" fill="#262C37" />
      <rect x="398" y="604" width="150" height="122" rx="28" fill="#262C37" />
      <rect x="208" y="566" width="104" height="52" rx="20" fill="#1A1F29" />
      <rect x="408" y="566" width="104" height="52" rx="20" fill="#1A1F29" />
      <rect x="92" y="760" width="536" height="94" rx="28" fill="#0A0D12" />
      <path d="M92 760H628" stroke="white" stroke-opacity="0.05" />
      <rect x="146" y="798" width="178" height="12" rx="6" fill="white" fill-opacity="0.12" />
      <rect x="396" y="798" width="178" height="12" rx="6" fill="#FF7300" fill-opacity="0.4" />
    </template>

    <template v-else-if="scene === 'smart-penthouse'">
      <defs>
        <linearGradient :id="assetId('bg')" x1="60" y1="80" x2="640" y2="910" gradientUnits="userSpaceOnUse">
          <stop stop-color="#121723" />
          <stop offset="1" stop-color="#3A2A21" />
        </linearGradient>
      </defs>

      <rect width="720" height="960" :fill="`url(#${assetId('bg')})`" />
      <rect x="52" y="52" width="616" height="856" rx="42" fill="#131820" stroke="white" stroke-opacity="0.05" />
      <rect x="92" y="104" width="248" height="262" rx="24" fill="#1E2630" />
      <rect x="110" y="124" width="88" height="222" rx="16" fill="#2D3641" />
      <rect x="210" y="124" width="112" height="222" rx="16" fill="#2D3641" />
      <path d="M126 316L168 264L206 296L246 218L286 254L324 186" stroke="#FF7300" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="388" y="150" width="234" height="308" rx="26" fill="#0F1217" />
      <rect x="416" y="178" width="178" height="156" rx="18" fill="#ECE9E3" />
      <rect x="432" y="194" width="146" height="124" rx="14" fill="#242A35" />
      <rect x="452" y="354" width="108" height="18" rx="9" fill="#FF7300" fill-opacity="0.75" />
      <rect x="426" y="386" width="162" height="24" rx="12" fill="white" fill-opacity="0.08" />
      <rect x="150" y="610" width="414" height="108" rx="28" fill="#C4A58A" />
      <rect x="176" y="562" width="162" height="70" rx="24" fill="#D6B79C" />
      <rect x="376" y="562" width="162" height="70" rx="24" fill="#D6B79C" />
      <rect x="92" y="774" width="536" height="86" rx="28" fill="#11161C" />
      <circle cx="560" cy="650" r="34" fill="#FF7300" fill-opacity="0.15" />
      <path d="M548 650H572" stroke="#FF7300" stroke-width="5" stroke-linecap="round" />
      <path d="M560 638V662" stroke="#FF7300" stroke-width="5" stroke-linecap="round" />
    </template>

    <template v-else-if="scene === 'listening-lounge'">
      <defs>
        <linearGradient :id="assetId('bg')" x1="94" y1="78" x2="626" y2="910" gradientUnits="userSpaceOnUse">
          <stop stop-color="#221915" />
          <stop offset="1" stop-color="#0F1217" />
        </linearGradient>
      </defs>

      <rect width="720" height="960" :fill="`url(#${assetId('bg')})`" />
      <rect x="56" y="56" width="608" height="848" rx="42" fill="#181614" stroke="white" stroke-opacity="0.05" />
      <rect x="108" y="116" width="96" height="238" rx="18" fill="#2B2A29" />
      <rect x="516" y="116" width="96" height="238" rx="18" fill="#2B2A29" />
      <circle cx="156" cy="178" r="28" fill="#FF7300" fill-opacity="0.6" />
      <circle cx="564" cy="178" r="28" fill="#FF7300" fill-opacity="0.6" />
      <circle cx="156" cy="268" r="22" fill="#0E1013" />
      <circle cx="564" cy="268" r="22" fill="#0E1013" />
      <rect x="250" y="186" width="220" height="124" rx="22" fill="#25211E" />
      <rect x="274" y="208" width="172" height="20" rx="10" fill="white" fill-opacity="0.1" />
      <rect x="274" y="246" width="102" height="18" rx="9" fill="#FF7300" fill-opacity="0.72" />
      <circle cx="438" cy="252" r="24" stroke="white" stroke-opacity="0.15" stroke-width="8" />
      <rect x="110" y="410" width="500" height="156" rx="28" fill="#111418" />
      <rect x="152" y="452" width="416" height="18" rx="9" fill="white" fill-opacity="0.06" />
      <rect x="276" y="608" width="168" height="208" rx="84" fill="#E7D8C8" />
      <rect x="300" y="744" width="120" height="38" rx="19" fill="#0F1217" />
      <rect x="104" y="604" width="98" height="232" rx="18" fill="#231E1A" />
      <rect x="518" y="604" width="98" height="232" rx="18" fill="#231E1A" />
      <path d="M144 636H172" stroke="#FF7300" stroke-width="6" stroke-linecap="round" />
      <path d="M548 636H576" stroke="#FF7300" stroke-width="6" stroke-linecap="round" />
    </template>

    <template v-else-if="scene === 'boardroom-suite'">
      <defs>
        <linearGradient :id="assetId('bg')" x1="74" y1="60" x2="642" y2="906" gradientUnits="userSpaceOnUse">
          <stop stop-color="#111821" />
          <stop offset="1" stop-color="#33404D" />
        </linearGradient>
      </defs>

      <rect width="720" height="960" :fill="`url(#${assetId('bg')})`" />
      <rect x="54" y="54" width="612" height="852" rx="42" fill="#131A22" stroke="white" stroke-opacity="0.05" />
      <rect x="102" y="112" width="516" height="248" rx="24" fill="#E9ECF1" />
      <rect x="128" y="138" width="464" height="196" rx="18" fill="#202833" />
      <rect x="156" y="166" width="408" height="140" rx="12" fill="#F4F0EB" />
      <path d="M196 270L266 216L328 240L392 188L460 224L520 184" stroke="#FF7300" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="154" y="470" width="412" height="126" rx="52" fill="#222C37" />
      <rect x="234" y="612" width="252" height="78" rx="22" fill="#2B3641" />
      <rect x="122" y="608" width="72" height="152" rx="24" fill="#E7E3DD" />
      <rect x="526" y="608" width="72" height="152" rx="24" fill="#E7E3DD" />
      <rect x="86" y="720" width="548" height="122" rx="30" fill="#0D1117" />
      <circle cx="218" cy="98" r="8" fill="white" fill-opacity="0.32" />
      <circle cx="360" cy="98" r="8" fill="#FF7300" fill-opacity="0.76" />
      <circle cx="502" cy="98" r="8" fill="white" fill-opacity="0.32" />
    </template>

    <template v-else-if="scene === 'outdoor-deck'">
      <defs>
        <linearGradient :id="assetId('sky')" x1="360" y1="0" x2="360" y2="620" gradientUnits="userSpaceOnUse">
          <stop stop-color="#173043" />
          <stop offset="0.55" stop-color="#2A5064" />
          <stop offset="1" stop-color="#FF7300" />
        </linearGradient>
      </defs>

      <rect width="720" height="960" fill="#0E161A" />
      <rect x="46" y="54" width="628" height="852" rx="42" fill="#11181E" stroke="white" stroke-opacity="0.05" />
      <rect x="74" y="86" width="572" height="338" rx="30" :fill="`url(#${assetId('sky')})`" />
      <rect x="74" y="120" width="572" height="12" fill="white" fill-opacity="0.1" />
      <rect x="74" y="184" width="572" height="12" fill="white" fill-opacity="0.1" />
      <rect x="74" y="248" width="572" height="12" fill="white" fill-opacity="0.1" />
      <rect x="140" y="210" width="440" height="184" rx="20" fill="#1A2329" />
      <rect x="168" y="236" width="384" height="132" rx="16" fill="#EEF2F5" />
      <rect x="188" y="254" width="344" height="96" rx="12" fill="#1A2329" />
      <circle cx="566" cy="148" r="34" fill="#FFF0DD" fill-opacity="0.62" />
      <rect x="102" y="472" width="516" height="136" rx="30" fill="#D8C1A8" />
      <rect x="130" y="440" width="108" height="64" rx="20" fill="#E9D4BC" />
      <rect x="482" y="440" width="108" height="64" rx="20" fill="#E9D4BC" />
      <rect x="92" y="706" width="164" height="152" rx="26" fill="#162026" />
      <rect x="464" y="706" width="164" height="152" rx="26" fill="#162026" />
      <rect x="286" y="678" width="148" height="180" rx="30" fill="#0A1116" />
      <path d="M314 728H406" stroke="#FF7300" stroke-width="8" stroke-linecap="round" />
      <path d="M130 778C154 746 194 746 218 778" stroke="#6CC18B" stroke-width="10" stroke-linecap="round" />
      <path d="M502 778C526 746 566 746 590 778" stroke="#6CC18B" stroke-width="10" stroke-linecap="round" />
    </template>

    <template v-else-if="scene === 'retail-experience'">
      <defs>
        <linearGradient :id="assetId('bg')" x1="74" y1="70" x2="644" y2="912" gradientUnits="userSpaceOnUse">
          <stop stop-color="#171616" />
          <stop offset="1" stop-color="#302318" />
        </linearGradient>
      </defs>

      <rect width="720" height="960" :fill="`url(#${assetId('bg')})`" />
      <rect x="54" y="54" width="612" height="852" rx="42" fill="#161312" stroke="white" stroke-opacity="0.05" />
      <rect x="98" y="120" width="146" height="294" rx="24" fill="#1C1A19" />
      <rect x="286" y="120" width="146" height="294" rx="24" fill="#1C1A19" />
      <rect x="474" y="120" width="146" height="294" rx="24" fill="#1C1A19" />
      <rect x="126" y="146" width="90" height="170" rx="18" fill="#F1EFEA" />
      <rect x="314" y="146" width="90" height="170" rx="18" fill="#F1EFEA" />
      <rect x="502" y="146" width="90" height="170" rx="18" fill="#F1EFEA" />
      <rect x="118" y="338" width="106" height="28" rx="14" fill="#FF7300" fill-opacity="0.7" />
      <rect x="306" y="338" width="106" height="28" rx="14" fill="white" fill-opacity="0.12" />
      <rect x="494" y="338" width="106" height="28" rx="14" fill="white" fill-opacity="0.12" />
      <circle cx="170" cy="96" r="8" fill="white" fill-opacity="0.36" />
      <circle cx="360" cy="96" r="8" fill="#FF7300" fill-opacity="0.76" />
      <circle cx="550" cy="96" r="8" fill="white" fill-opacity="0.36" />
      <rect x="128" y="520" width="128" height="250" rx="22" fill="#2A231D" />
      <rect x="296" y="468" width="128" height="302" rx="22" fill="#2A231D" />
      <rect x="464" y="564" width="128" height="206" rx="22" fill="#2A231D" />
      <path d="M152 620H232" stroke="#FF7300" stroke-width="8" stroke-linecap="round" />
      <path d="M320 568H400" stroke="#FF7300" stroke-width="8" stroke-linecap="round" />
      <path d="M488 664H568" stroke="#FF7300" stroke-width="8" stroke-linecap="round" />
      <rect x="94" y="808" width="532" height="64" rx="22" fill="#0F0F10" />
    </template>

    <template v-else-if="scene === 'multiroom-control'">
      <defs>
        <linearGradient :id="assetId('bg')" x1="92" y1="68" x2="632" y2="900" gradientUnits="userSpaceOnUse">
          <stop stop-color="#101722" />
          <stop offset="1" stop-color="#202836" />
        </linearGradient>
      </defs>

      <rect width="720" height="960" :fill="`url(#${assetId('bg')})`" />
      <rect x="56" y="56" width="608" height="848" rx="42" fill="#121925" stroke="white" stroke-opacity="0.05" />
      <rect x="96" y="112" width="184" height="704" rx="26" fill="#0C1118" />
      <rect x="126" y="146" width="124" height="38" rx="12" fill="#FF7300" fill-opacity="0.7" />
      <rect x="126" y="206" width="124" height="12" rx="6" fill="white" fill-opacity="0.08" />
      <rect x="126" y="252" width="124" height="216" rx="18" fill="#1A2231" />
      <rect x="126" y="498" width="124" height="216" rx="18" fill="#1A2231" />
      <path d="M158 286H218" stroke="#FF7300" stroke-width="6" stroke-linecap="round" />
      <path d="M158 532H218" stroke="#FF7300" stroke-width="6" stroke-linecap="round" />
      <rect x="326" y="118" width="298" height="236" rx="26" fill="#1A2230" />
      <rect x="354" y="148" width="242" height="180" rx="20" fill="#EAEFF4" />
      <rect x="382" y="176" width="78" height="52" rx="16" fill="#FF7300" fill-opacity="0.72" />
      <rect x="472" y="176" width="94" height="52" rx="16" fill="#263143" />
      <rect x="382" y="244" width="184" height="56" rx="18" fill="#263143" />
      <rect x="326" y="404" width="298" height="412" rx="28" fill="#131A24" />
      <rect x="356" y="438" width="112" height="148" rx="18" fill="#20293A" />
      <rect x="482" y="438" width="112" height="148" rx="18" fill="#20293A" />
      <rect x="356" y="604" width="238" height="32" rx="16" fill="#FF7300" fill-opacity="0.68" />
      <rect x="356" y="662" width="238" height="20" rx="10" fill="white" fill-opacity="0.08" />
      <rect x="356" y="700" width="178" height="20" rx="10" fill="white" fill-opacity="0.08" />
    </template>

    <template v-else>
      <rect width="720" height="960" fill="#111111" />
    </template>
  </svg>
</template>

<script setup lang="ts">
import { useAttrs, useId } from 'vue'
import type { AvSceneKey } from '~/data/homepage'

defineOptions({
  inheritAttrs: false
})

defineProps<{
  scene: AvSceneKey
}>()

const attrs = useAttrs()
const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

const assetId = (name: string) => `${uid}-${name}`
</script>
