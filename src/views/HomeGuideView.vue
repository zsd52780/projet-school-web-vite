<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import HomeExploreSection from '../components/home/DawnExplore.vue'
import eraLogo from '../assets/era-logo.png'

const pointer = ref({ x: 0, y: 0 })
const sceneStyle = computed(() => ({ '--pointer-x': `${pointer.value.x}px`, '--pointer-y': `${pointer.value.y}px` }))
const topics = [
  { id: 'code', label: '前端开发', english: 'CODE', icon: '</>', to: '/features', position: 'code' },
  { id: 'design', label: '灵感设计', english: 'DESIGN', icon: '✧', to: '/features?item=color', position: 'design' },
  { id: 'tools', label: '实用工具', english: 'TOOLS', icon: '⌘', to: '/features', position: 'tools' },
  { id: 'resources', label: '数字资源', english: 'RESOURCES', icon: '▱', to: '/shop', position: 'resources' },
]

function moveLight(event) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bounds = event.currentTarget.getBoundingClientRect()
  pointer.value = {
    x: (event.clientX - bounds.left - bounds.width / 2) * 0.025,
    y: (event.clientY - bounds.top - bounds.height / 2) * 0.02,
  }
}
</script>

<template>
  <div class="home-page">
    <section id="home" class="hero" aria-labelledby="home-title" :style="sceneStyle" @pointermove="moveLight" @pointerleave="pointer = { x: 0, y: 0 }">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="hero-heading">
        <p class="eyebrow"><span class="tiny-spark">✧</span> A NEW ERA BEGINS</p>
        <h1 id="home-title">让灵感，迎来<span>新的时代。</span></h1>
        <p class="hero-subtitle">记录技术，分享灵感。每一次探索，都是新的开始。</p>
      </div>

      <div class="dawn-scene">
        <div class="landscape" aria-hidden="true">
          <div class="dawn-aura"></div>
          <div class="sun-disc"></div>
          <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
          <div class="horizon-line"></div>
          <div class="horizon-ground"></div>
          <div class="horizon-reflection"></div>
        </div>

        <svg class="connection-lines" viewBox="0 0 1120 330" fill="none" aria-hidden="true">
          <defs><linearGradient id="line-fade"><stop stop-color="#cbb2d9" stop-opacity=".2"/><stop offset=".5" stop-color="#b085c6" stop-opacity=".65"/><stop offset="1" stop-color="#d0b8d7" stop-opacity=".2"/></linearGradient></defs>
          <path class="growth-line line-one" pathLength="1" d="M435 152 C335 152 320 69 198 69"/>
          <path class="growth-line line-two" pathLength="1" d="M680 151 C768 151 792 58 936 58"/>
          <path class="growth-line line-three" pathLength="1" d="M438 176 C310 176 343 262 200 262"/>
          <path class="growth-line line-four" pathLength="1" d="M771 181 C855 181 810 247 936 247"/>
          <circle cx="319" cy="104" r="3" fill="#c59ad5"/><circle cx="805" cy="88" r="2.5" fill="#c59ad5"/>
          <circle cx="326" cy="215" r="2" fill="#c59ad5"/><circle cx="842" cy="219" r="3" fill="#c59ad5"/>
        </svg>

        <div class="hero-wordmark">
          <svg viewBox="0 0 1044 272" role="img" aria-label="era，新时代" class="wordmark-svg">
            <defs>
              <mask id="era-handwriting" maskUnits="userSpaceOnUse" x="0" y="0" width="1044" height="272">
                <path class="ink-stroke stroke-first" pathLength="1" d="M115 138 H274 C354 138 355 35 273 35 H147 C81 35 35 81 35 139 C35 201 70 236 139 236 H335 C386 236 414 210 414 152 V132 C414 74 450 35 513 35 H628"/>
                <path class="ink-stroke stroke-second" pathLength="1" d="M864 238 H739 C668 238 628 195 628 135 C628 75 675 35 739 35 H838 C899 35 922 78 922 137 V179 C922 218 946 237 980 237 H1010"/>
              </mask>
            </defs>
            <image :href="eraLogo" width="1044" height="272" mask="url(#era-handwriting)" />
            <path class="writing-light" pathLength="1" d="M115 138 H274 C354 138 355 35 273 35 H147 C81 35 35 81 35 139 C35 201 70 236 139 236 H335 C386 236 414 210 414 152 V132 C414 74 450 35 513 35 H628"/>
          </svg>
          <div class="wordmark-caption"><span>EXPLORE</span><i></i><span>CREATE</span><i></i><span>EVOLVE</span></div>
        </div>

        <RouterLink v-for="topic in topics" :key="topic.id" :to="topic.to" class="topic" :class="`topic-${topic.position}`" :aria-label="`探索${topic.label}`">
          <span class="topic-icon" aria-hidden="true">{{ topic.icon }}</span>
          <span class="topic-label">{{ topic.label }}<small>{{ topic.english }}</small></span>
          <span class="topic-arrow" aria-hidden="true">↗</span>
        </RouterLink>
        <span class="scene-point point-one" aria-hidden="true">+</span><span class="scene-point point-two" aria-hidden="true">+</span>
        <div class="horizon-label" aria-hidden="true"><span>THE FIRST LIGHT</span><span>无限可能，正在发生</span></div>
      </div>

      <div class="hero-action">
        <RouterLink to="/login" class="home-primary-link">探索新可能 <span aria-hidden="true">↗</span></RouterLink>
      </div>
      <div class="hero-bottom">
        <span class="hero-bottom-note">IDEAS GROW HERE.</span>
      </div>
    </section>

    <div class="belief-strip" aria-label="空间理念"><span>始于好奇</span><span class="strip-star" aria-hidden="true">✧</span><span>成于创造</span><span class="strip-star" aria-hidden="true">✧</span><span>不止于此</span><span class="strip-english">STAY CURIOUS. KEEP CREATING.</span></div>
    <HomeExploreSection />
  </div>
</template>

<style scoped>
.home-page{--paper:#faf9f6;--ink:#2b2034;--muted:#847c8b;--purple:#aa6ac6;--line:rgba(64,40,76,.1);overflow:clip;background:var(--paper);color:var(--ink);font-family:Inter,"SF Pro Display",-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;font-weight:400}
.home-page a{outline-offset:5px;transition:color .2s,background .2s,box-shadow .2s,transform .2s}
.home-page a:focus-visible{outline:2px solid #a460c1}
.hero{position:relative;isolation:isolate;max-width:1680px;margin:auto;min-height:760px;padding-top:69px}
.hero-grid{position:absolute;inset:0 0 80px;z-index:-3;opacity:.4;background-image:linear-gradient(#bda8ca18 1px,transparent 1px),linear-gradient(90deg,#bda8ca18 1px,transparent 1px);background-size:70px 70px;mask-image:radial-gradient(ellipse at 50% 30%,#000 0%,transparent 67%)}
.hero-heading{text-align:center;position:relative;z-index:4;padding-inline:20px}
.eyebrow{font-family:ui-monospace,"SFMono-Regular",monospace;font-size:10px;letter-spacing:3px;font-weight:500;color:#897091;display:flex;align-items:center;justify-content:center;gap:10px}
.tiny-spark{font:20px Georgia,serif;color:#ae78c4;line-height:1}
h1{font-size:clamp(34px,3.55vw,53px);font-weight:500;letter-spacing:-2px;line-height:1.35;margin-top:22px}
h1>span{background:linear-gradient(110deg,#74518d,#b57cc5 75%,#bb80af);background-clip:text;-webkit-background-clip:text;color:transparent}
.hero-subtitle{font-size:12px;letter-spacing:1px;color:#938799;line-height:1.9;margin-top:18px}
.dawn-scene{--intro-delay:.3s;position:relative;height:350px;width:min(1120px,100%);margin:5px auto 0;isolation:isolate}
.landscape{position:absolute;top:0;bottom:-65px;left:50%;width:min(1450px,100vw);transform:translateX(-50%);z-index:-2;overflow:hidden;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}
.dawn-aura{position:absolute;width:900px;height:470px;border-radius:50%;top:-55px;left:calc(50% - 450px);background:radial-gradient(ellipse at 50% 68%,#ffead4cc 0%,#f6dae08a 25%,#e7daf4b3 43%,#efeaf7aa 56%,transparent 73%);filter:blur(14px);transform:translate(var(--pointer-x),var(--pointer-y));animation:dawn-rise 1.9s var(--intro-delay) ease-out both;transition:transform 1s ease-out}
.sun-disc{position:absolute;width:326px;height:326px;border-radius:50%;left:calc(50% - 163px);top:36px;border:1px solid #fff9;box-shadow:0 0 70px #ffedd780,inset 0 0 55px #fff8;background:linear-gradient(180deg,#fff7f0a6,#fff3df80 60%,#f9d7dd4d);animation:sun-rise 2.1s var(--intro-delay) cubic-bezier(.19,1,.22,1) both;transform:translate(var(--pointer-x),var(--pointer-y));transition:transform 1s}
.horizon-line{position:absolute;top:278px;left:2%;width:96%;height:160px;border-top:1px solid #fff;border-radius:50% 50% 0 0;box-shadow:0 -9px 23px #fff7f2b3,0 -1px 3px #dbc4eaa3;animation:horizon-enter 1.8s var(--intro-delay) ease-out both}
.horizon-ground{position:absolute;top:280px;bottom:-20px;left:0;right:0;background:linear-gradient(180deg,#faf9f6ee,#faf9f6 70%);border-radius:50% 50% 0 0}
.horizon-reflection{position:absolute;top:280px;width:470px;height:85px;left:calc(50% - 235px);background:radial-gradient(ellipse at 50% 0%,#efd9f363,transparent 72%)}
.orbit{position:absolute;border:1px solid #cdb5db3b;width:780px;height:230px;top:50px;left:calc(50% - 390px);border-radius:50%;transform:rotate(-13deg);mask-image:linear-gradient(90deg,transparent,#0008,#0003,transparent)}
.orbit-two{width:980px;height:285px;top:12px;left:calc(50% - 490px);transform:rotate(11deg);opacity:.6}
.connection-lines{position:absolute;inset:0;width:100%;height:330px;overflow:visible;pointer-events:none}
.growth-line{stroke:url(#line-fade);stroke-width:1;stroke-dasharray:1;stroke-dashoffset:1;animation:grow-line 1.2s calc(1.15s + var(--intro-delay)) cubic-bezier(.25,.46,.45,.94) forwards}
.line-two{animation-delay:calc(1.35s + var(--intro-delay))}
.line-three{animation-delay:calc(1.5s + var(--intro-delay))}
.line-four{animation-delay:calc(1.65s + var(--intro-delay))}
.connection-lines circle{opacity:0;animation:appear .7s calc(2s + var(--intro-delay)) forwards}
.hero-wordmark{position:absolute;width:460px;left:calc(50% - 230px);top:105px;z-index:2;transform:translate(calc(var(--pointer-x) * -.3),calc(var(--pointer-y) * -.3));transition:transform .8s ease-out}
.wordmark-svg{display:block;width:100%;overflow:visible;filter:drop-shadow(0 6px 18px #b795c512)}
.ink-stroke{stroke:#fff;fill:none;stroke-width:108;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:write-logo 1.2s calc(.15s + var(--intro-delay)) cubic-bezier(.4,0,.2,1) forwards}
.stroke-second{animation-duration:.85s;animation-delay:calc(.95s + var(--intro-delay))}
.writing-light{fill:none;stroke:#d49aed;stroke-width:6;stroke-linecap:round;stroke-dasharray:.035 .965;stroke-dashoffset:1;filter:drop-shadow(0 0 10px #e6a8ff);animation:writing-light 1.25s calc(.15s + var(--intro-delay)) ease-in-out both}
.wordmark-caption{display:flex;align-items:center;justify-content:center;gap:15px;margin-top:23px;font:8px ui-monospace,monospace;letter-spacing:3px;color:#a188ac;opacity:0;animation:appear .9s calc(1.35s + var(--intro-delay)) forwards}
.wordmark-caption i{width:2px;height:2px;border-radius:50%;background:#b79bc1}
.topic{position:absolute;display:flex;align-items:center;gap:12px;padding:12px 14px 12px 12px;border:1px solid #ffffffed;background:linear-gradient(120deg,#fff9,#ffffffc2);backdrop-filter:blur(9px);border-radius:12px;min-width:150px;text-align:left;box-shadow:0 8px 30px #694c7c07;opacity:0;animation:topic-enter .8s calc(var(--delay) + var(--intro-delay)) cubic-bezier(.16,1,.3,1) forwards;z-index:3}
.topic-code{left:5%;top:38px;--delay:1.5s;transform:rotate(-5deg)}
.topic-design{right:3.8%;top:28px;--delay:1.65s;transform:rotate(5deg)}
.topic-tools{left:5.7%;top:228px;--delay:1.8s;transform:rotate(3deg)}
.topic-resources{right:3.8%;top:216px;--delay:1.95s;transform:rotate(-4deg)}
.topic:hover{background:#fff;box-shadow:0 12px 34px #8e63a21c;border-color:#d9b9e7;translate:0 -4px}
.topic-icon{display:grid;place-items:center;width:32px;height:32px;background:#f3eaf766;border:1px solid #e5d8ed80;border-radius:8px;color:#a576bb;font:16px ui-monospace,monospace}
.topic-label{font-size:12px;letter-spacing:.5px;white-space:nowrap}
.topic-label small{display:block;font:7px ui-monospace,monospace;letter-spacing:1.3px;color:#a89aaf;margin-top:5px}
.topic-arrow{font-size:14px;color:#b8a4c1;margin-left:7px}
.scene-point{position:absolute;color:#b9a0c6;font-weight:300;font-size:15px;opacity:.8}
.point-one{left:26%;top:35px}
.point-two{right:23%;top:262px}
.horizon-label{position:absolute;top:302px;left:0;right:0;display:flex;justify-content:space-between;padding-inline:5%;color:#a897ae;font:7px ui-monospace,monospace;letter-spacing:1.5px;opacity:0;animation:appear 1s calc(1s + var(--intro-delay)) forwards}
.horizon-label span:last-child{font-size:9px;letter-spacing:2px}
.hero-action{position:relative;z-index:4;display:flex;justify-content:center;align-items:center;gap:18px;margin-top:4px}
.home-primary-link{border:0;font-weight:400;line-height:1.4;display:inline-flex;align-items:center;justify-content:center;gap:33px;min-height:48px;padding:14px 24px;font-size:12px;border-radius:28px}
.home-primary-link{color:#fff;background:#302438;box-shadow:0 5px 16px #31223815}
.home-primary-link:hover{background:#68417c;transform:translateY(-2px);box-shadow:0 8px 22px #68417c20}
.home-primary-link span{font-size:19px;font-weight:300;line-height:1}
.hero-bottom{display:flex;justify-content:center;align-items:center;max-width:1240px;margin:64px auto 0;padding:0 0 25px;font-size:9px;color:#9e92a5}
.hero-bottom-note{font:8px ui-monospace,monospace;letter-spacing:2px;color:#baaec0}
.belief-strip{border-block:1px solid var(--line);padding:25px 52px;display:flex;align-items:center;justify-content:center;gap:52px;background:#f7f4f7a3;color:#75677e;font-size:12px;letter-spacing:3px}
.strip-star{font:24px Georgia,serif;color:#bc97ce;line-height:1}
.strip-english{font:8px ui-monospace,monospace;color:#ae9cb6;letter-spacing:2px;margin-left:88px}
@keyframes write-logo{to{stroke-dashoffset:0}}
@keyframes writing-light{0%{stroke-dashoffset:1;opacity:0}10%{opacity:.9}90%{opacity:.8}100%{stroke-dashoffset:0;opacity:0}}
@keyframes grow-line{to{stroke-dashoffset:0}}
@keyframes appear{to{opacity:1}}
@keyframes topic-enter{from{opacity:0;translate:0 15px}to{opacity:1;translate:0 0}}
@keyframes dawn-rise{from{opacity:0;scale:.8;translate:0 30px}to{opacity:1;scale:1;translate:0 0}}
@keyframes sun-rise{from{opacity:0;translate:0 70px}to{opacity:1;translate:0 0}}
@keyframes horizon-enter{from{opacity:0;scale:.75}to{opacity:1;scale:1}}
@media(min-width:1500px){
.hero{min-height:810px;padding-top:82px}
.dawn-scene{margin-top:20px;height:365px}
.hero-bottom{margin-top:75px}
}
@media(max-width:1340px){
.hero-bottom{margin-inline:52px}
.hero-bottom{padding-bottom:25px}
.hero{min-height:740px;padding-top:60px}
.hero-bottom{margin-top:55px}
}
@media(max-width:1000px){
.hero{min-height:710px;padding-top:60px}
.hero-heading h1{font-size:42px}
.hero-subtitle{font-size:11px}
.dawn-scene{margin-top:20px;height:330px}
.hero-wordmark{width:370px;left:calc(50% - 185px);top:108px}
.topic{min-width:125px;gap:8px;padding:10px}
.topic-code{left:5%;top:33px}
.topic-design{right:4%;top:25px}
.topic-tools{left:4%;top:235px}
.topic-resources{right:4%;top:221px}
.topic-label{font-size:11px}
.topic-icon{width:29px;height:29px;font-size:14px}
.topic-arrow{margin-left:1px}
.connection-lines{opacity:.7}
.wordmark-caption{font-size:7px;gap:12px}
.horizon-label{display:none}
.hero-bottom{margin:55px 30px 0}
.belief-strip{gap:35px;padding-inline:30px}
.strip-english{margin-left:25px;font-size:7px;letter-spacing:1px}
.landscape{width:110vw}
.sun-disc{width:300px;height:300px;left:calc(50% - 150px)}
}
@media(max-width:700px){
.hero{padding-top:45px;min-height:726px}
.eyebrow{font-size:8px;letter-spacing:2.4px;gap:8px}
.tiny-spark{font-size:17px}
.hero-heading h1{font-size:clamp(28px,6vw,40px);letter-spacing:-1.2px;margin-top:20px}
.hero-subtitle{font-size:10px;letter-spacing:.3px;max-width:265px;margin:15px auto 0;line-height:1.9}
.dawn-scene{height:350px;margin-top:8px;max-width:500px}
.hero-wordmark{width:67%;left:16.5%;top:127px}
.wordmark-caption{font-size:6px;letter-spacing:2px;gap:10px;margin-top:16px}
.topic{border-radius:9px;padding:9px;min-width:126px;gap:8px}
.topic-code{top:29px;left:8%;--delay:1.5s}
.topic-design{top:40px;right:7%;--delay:1.65s}
.topic-tools{top:259px;left:7%;--delay:1.8s}
.topic-resources{top:267px;right:6%;--delay:1.95s}
.topic-label{font-size:10px}
.topic-label small{font-size:6px;letter-spacing:.8px;margin-top:4px}
.topic-icon{width:26px;height:26px;font-size:13px;border-radius:7px}
.topic-arrow{font-size:12px;margin-left:3px}
.connection-lines{height:350px;inset:7px 0 0;opacity:.45}
.point-one{top:96px;left:17%;font-size:11px}
.point-two{right:17%;top:230px;font-size:11px}
.sun-disc{width:255px;height:255px;top:45px;left:calc(50% - 127.5px)}
.dawn-aura{width:620px;height:400px;left:calc(50% - 310px);top:-10px;filter:blur(10px)}
.horizon-line{top:257px;left:-15%;width:130%;height:130px}
.horizon-ground{top:259px;border-radius:40% 40% 0 0;left:-15%;right:-15%}
.horizon-reflection{top:259px;width:280px;left:calc(50% - 140px)}
.orbit{width:440px;height:180px;left:calc(50% - 220px);top:92px}
.orbit-two{width:580px;height:200px;left:calc(50% - 290px);top:82px}
.hero-action{gap:5px;margin-top:7px}
.home-primary-link{font-size:11px;min-height:44px;padding:12px 18px;gap:21px}
.home-primary-link>span{font-size:16px}
.hero-bottom{display:none}
.belief-strip{padding:22px 20px;gap:23px;font-size:10px;letter-spacing:2px}
.strip-star{font-size:18px}
.strip-english{display:none}
}
@media(max-width:360px){
.hero-heading h1{font-size:27px}
.topic{min-width:116px}
.topic-code{left:6%}
.topic-design{right:5%}
.topic-tools{left:5%}
.topic-resources{right:4%}
.belief-strip{gap:17px}
}
@media(prefers-reduced-motion:reduce){
*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.001ms!important;animation-delay:0s!important;transition:none!important}
.ink-stroke,.growth-line{stroke-dashoffset:0}
.writing-light{display:none}
.topic,.wordmark-caption,.horizon-label,.connection-lines circle{opacity:1}
.dawn-aura,.sun-disc,.hero-wordmark{transform:none!important}
}
</style>
