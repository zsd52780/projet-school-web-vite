<script setup>
import eraLogo from '../assets/era-logo.png'

defineProps({
  number: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <aside class="auth-scene" aria-label="era 个人空间">
    <div class="scene-grid" aria-hidden="true"></div>
    <div class="scene-top"><span>✧ A NEW ERA BEGINS</span><span>{{ number }} / 02</span></div>
    <div class="scene-art" aria-hidden="true">
      <div class="scene-orbit scene-orbit-outer"></div>
      <div class="scene-orbit scene-orbit-inner"></div>
      <div class="scene-sun"></div>
      <div class="scene-horizon"></div>
      <img :src="eraLogo" alt="" />
    </div>
    <div class="scene-copy">
      <span>EXPLORE · CREATE · EVOLVE</span>
      <h2>{{ title }}</h2>
      <p>{{ description }}</p>
    </div>
    <div class="scene-bottom"><span>IDEAS GROW HERE.</span><span>ERA PERSONAL SPACE</span></div>
  </aside>
</template>

<style scoped>
.auth-scene{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:space-between;min-height:610px;overflow:hidden;padding:28px 34px 24px;border:1px solid #e7dfe9;border-radius:8px;background:#f4eff4;color:#2b2034}
.scene-grid{position:absolute;inset:0;z-index:-1;background-image:linear-gradient(#bda8ca12 1px,transparent 1px),linear-gradient(90deg,#bda8ca12 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(#0009,transparent 80%)}
.scene-top,.scene-bottom{display:flex;justify-content:space-between;gap:12px;font:9px/1.5 ui-monospace,SFMono-Regular,monospace;letter-spacing:2px;color:#967fa0}
.scene-art{position:absolute;top:267px;left:50%;width:min(480px,calc(100% - 32px));aspect-ratio:48/31;transform:translate(-50%,-50%);pointer-events:none}
.scene-art img{position:absolute;z-index:2;left:50%;top:42.58%;width:54.17%;height:auto;transform:translateX(-50%);filter:drop-shadow(0 8px 16px #ad7fc32c)}
.scene-sun{position:absolute;top:3.87%;left:50%;width:57.5%;aspect-ratio:1;border:1px solid #fff9;border-radius:50%;transform:translateX(-50%);background:radial-gradient(circle at 50% 40%,#fffdf8,#ffe8d4 38%,#ead9e9 66%,#f5eff4 100%);box-shadow:0 0 85px #e9c3db72,inset 0 0 50px #fff9}
.scene-orbit{position:absolute;top:18.71%;left:50%;width:87.5%;height:51.61%;border:1px solid #c6accb86;border-radius:50%;transform:translateX(-50%) rotate(-18deg)}
.scene-orbit-inner{top:20.97%;width:68.75%;height:48.39%;transform:translateX(-50%) rotate(18deg);border-color:#d4bdcfaa}
.scene-horizon{position:absolute;top:81.61%;left:-10%;right:-10%;height:100px;border-top:1px solid #fff;border-radius:50% 50% 0 0;background:linear-gradient(#f4eff4c9,#f4eff4 70%);box-shadow:0 -12px 40px #fff8}
.scene-copy{position:relative;z-index:3;margin-top:auto;padding-bottom:48px;max-width:350px}
.scene-copy>span{font:9px ui-monospace,SFMono-Regular,monospace;letter-spacing:2px;color:#8a6b99}
.scene-copy h2{margin:17px 0 9px;font-size:31px;font-weight:500;line-height:1.35;letter-spacing:0}
.scene-copy p{font-size:12px;line-height:1.9;color:#766879}
.scene-bottom{padding-top:15px;border-top:1px solid #cbbacf80;font-size:8px}
@media(max-width:900px){.auth-scene{padding-inline:25px}.scene-copy h2{font-size:26px}}
@media(max-width:760px){
  .auth-scene{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);grid-template-rows:auto 1fr;gap:10px 14px;align-items:center;min-height:156px;padding:18px}
  .scene-top{grid-column:1/-1;font-size:8px}
  .scene-top span:last-child{display:none}
  .scene-art{position:relative;grid-column:2;grid-row:2;justify-self:end;top:auto;left:auto;width:min(100%,200px);transform:none;opacity:.85}
  .scene-horizon{display:none}
  .scene-copy{grid-column:1;grid-row:2;margin:0;padding:0;max-width:none}
  .scene-copy>span,.scene-copy p,.scene-bottom{display:none}
  .scene-copy h2{margin:0;font-size:20px}
}
@media(max-width:390px){.scene-copy h2{font-size:18px}}
</style>
