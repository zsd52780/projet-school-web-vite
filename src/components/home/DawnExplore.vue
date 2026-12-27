<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section id="explore" class="explore-section" aria-labelledby="explore-title">
    <div class="section-inner">
      <div class="section-heading">
        <p class="section-index"><span class="index-line" aria-hidden="true"></span> 01 / EXPLORE</p>
        <div class="heading-row">
          <h2 id="explore-title">每一次好奇，<br /><em>都有新的方向。</em></h2>
          <p class="section-intro">从灵感出发，在这里认识创作者、浏览技术方向，发现值得继续探索的内容。</p>
        </div>
      </div>

      <div class="destination-grid">
        <RouterLink to="/features" class="destination destination-tools" aria-label="探索功能列表">
          <span class="destination-header"><span class="destination-number">01 / TOOLS</span><span class="destination-arrow" aria-hidden="true">↗</span></span>
          <span class="tools-visual" aria-hidden="true">
            <span class="tools-window">
              <span class="window-bar"><i></i><i></i><i></i><span>era / workspace</span></span>
              <span class="window-body">
                <span class="window-side"><b></b><b></b><b></b><b></b></span>
                <span class="window-lines"><b class="line-long"></b><b class="line-medium"></b><b class="line-short"></b><b class="line-wide"></b><b class="line-medium"></b></span>
                <span class="window-preview"><span></span><span></span><span></span></span>
              </span>
            </span>
            <span class="visual-tag tag-one">JSON</span><span class="visual-tag tag-two">DESIGN</span><span class="visual-tag tag-three">TEXT</span>
          </span>
          <span class="destination-copy"><span class="destination-title">探索功能</span><span class="destination-description">看看尚在筹备的小工具与创意实验。</span><span class="destination-link">查看功能列表 <span aria-hidden="true">↗</span></span></span>
        </RouterLink>

        <RouterLink to="/shop" class="destination destination-resources" aria-label="浏览资源商城">
          <span class="destination-header"><span class="destination-number">02 / RESOURCES</span><span class="destination-arrow" aria-hidden="true">↗</span></span>
          <span class="resources-visual" aria-hidden="true">
            <span class="paper paper-back"></span><span class="paper paper-mid"></span>
            <span class="paper paper-front"><span class="paper-kicker">ERA / NOTES</span><span class="paper-symbol">&lt;/&gt;</span><span class="paper-rule"></span><span class="paper-label">BUILD WHAT'S NEXT</span></span>
          </span>
          <span class="destination-copy"><span class="destination-title">发现资源</span><span class="destination-description">浏览设计与开发的示例资源。</span><span class="destination-link">浏览资源商城 <span aria-hidden="true">↗</span></span></span>
        </RouterLink>

        <RouterLink to="/about" class="destination destination-about" aria-label="了解站长">
          <span class="destination-header"><span class="destination-number">03 / ABOUT</span><span class="destination-arrow" aria-hidden="true">↗</span></span>
          <span class="about-visual" aria-hidden="true"><span class="about-ring ring-outer"></span><span class="about-ring ring-inner"></span><span class="about-monogram">e.</span><span class="about-tick tick-one"></span><span class="about-tick tick-two"></span></span>
          <span class="destination-copy"><span class="destination-title">认识创作者</span><span class="destination-description">关于这个空间，以及它所记录的想法。</span><span class="destination-link">了解站长 <span aria-hidden="true">↗</span></span></span>
        </RouterLink>
      </div>
    </div>
  </section>

  <section id="about" class="manifesto-section" aria-labelledby="manifesto-title">
    <div class="section-inner manifesto-inner">
      <p class="section-index"><span class="index-line" aria-hidden="true"></span> 02 / THE IDEA</p>
      <div class="manifesto-content">
        <p class="manifesto-small">A PERSONAL SPACE FOR WHAT COMES NEXT</p>
        <h2 id="manifesto-title">记录技术，<br /><span>分享灵感。</span></h2>
        <div class="manifesto-bottom"><p>era，是一个持续生长的个人技术空间。把学习、实践与想法放在这里，等待下一次新的开始。</p><span class="manifesto-mark" aria-hidden="true">e<span>.</span></span></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.explore-section,.manifesto-section{color:#2b2034}
.explore-section{background:#faf9f6;padding:118px 24px 130px}
.section-inner{width:min(1180px,100%);margin-inline:auto}
.section-index{display:flex;align-items:center;gap:14px;margin:0;color:#8a748d;font:600 11px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em}
.index-line{width:32px;height:1px;background:#aa79b9}
.section-heading{margin-bottom:52px}
.heading-row{display:flex;justify-content:space-between;align-items:end;gap:50px;margin-top:31px}
.heading-row h2{margin:0;font-size:clamp(42px,5vw,74px);line-height:1.2;font-weight:500;letter-spacing:0}
.heading-row h2 em{font-style:normal;color:#a26eb3}
.section-intro{max-width:300px;margin:0 0 7px;color:#726976;font-size:15px;line-height:1.9}
.destination-grid{display:grid;grid-template-columns:1.25fr .87fr;grid-template-rows:repeat(2,minmax(252px,1fr));gap:16px}
.destination{position:relative;display:flex;flex-direction:column;min-width:0;overflow:hidden;padding:27px 30px;border:1px solid #e8e1e9;border-radius:7px;color:#2b2034;text-align:left;text-decoration:none;cursor:pointer;transition:border-color .3s,box-shadow .3s,transform .3s}
.destination:hover{border-color:#b98bc6;box-shadow:0 18px 38px #48305014;transform:translateY(-3px)}
.destination:focus-visible{outline:3px solid #8b50a0;outline-offset:3px}
.destination-header{position:relative;z-index:2;display:flex;align-items:start;justify-content:space-between;width:100%}
.destination-number{font:600 11px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#7c6e7e}
.destination-arrow{font-size:22px;line-height:1;transition:transform .3s}
.destination:hover .destination-arrow,.destination:hover .destination-link span{transform:translate(3px,-3px)}
.destination-copy{position:relative;z-index:2;display:flex;flex-direction:column;align-items:start;gap:8px;margin-top:auto}
.destination-title{font-size:25px;font-weight:600;line-height:1.3}
.destination-description{max-width:320px;color:#625a65;font-size:13px;line-height:1.7}
.destination-link{display:inline-flex;align-items:center;gap:9px;margin-top:10px;color:#4d3158;font-size:12px;font-weight:700}
.destination-link span{display:inline-block;font-size:15px;transition:transform .3s}
.destination-tools{grid-row:span 2;min-height:520px;background:#f1eaf4}
.tools-visual{position:absolute;top:72px;right:5%;left:9%;height:258px;transform:rotate(-3deg);transition:transform .5s}
.destination-tools:hover .tools-visual{transform:rotate(-1deg) translateY(-4px)}
.tools-window{display:block;width:90%;height:208px;background:#fff;border:1px solid #c9b9d1;border-radius:6px;box-shadow:15px 20px 0 #d5c6dc,0 28px 40px #55356025;overflow:hidden}
.window-bar{display:flex;align-items:center;gap:5px;height:30px;padding:0 12px;background:#f9f7fa;border-bottom:1px solid #eae1ed}
.window-bar i{width:5px;height:5px;border-radius:50%;background:#d4bdde}
.window-bar span{margin-left:auto;color:#a796ad;font:8px ui-monospace,SFMono-Regular,Menlo,monospace}
.window-body{display:flex;height:calc(100% - 30px)}
.window-side{display:flex;flex-direction:column;gap:12px;width:45px;padding:20px 15px;border-right:1px solid #eee6ef;background:#fcfafc}
.window-side b{width:13px;height:7px;border-radius:2px;background:#e0d3e5}
.window-lines{display:flex;flex-direction:column;gap:13px;flex:1;padding:25px 17px}
.window-lines b{height:7px;border-radius:2px;background:#e9e2ed}.window-lines .line-long{width:75%;background:#bb91c9}.window-lines .line-medium{width:56%}.window-lines .line-short{width:37%;background:#d6bedf}.window-lines .line-wide{width:87%}
.window-preview{display:flex;gap:5px;align-items:end;width:30%;margin:21px 18px 22px 0;padding:11px;background:#f4eff5;border-radius:3px}
.window-preview span{flex:1;height:42%;background:#c8aad2}.window-preview span:nth-child(2){height:75%;background:#a774bb}.window-preview span:nth-child(3){height:57%;background:#d8c4df}
.visual-tag{position:absolute;display:block;padding:8px 12px;border:1px solid #d0b7d7;border-radius:3px;background:#fff;color:#815592;font:700 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;box-shadow:0 8px 16px #49304f16}
.tag-one{top:3px;right:2%}.tag-two{top:155px;right:-1%}.tag-three{bottom:9px;left:20%}
.destination-resources{background:#f9f5ef}
.resources-visual{position:absolute;top:39px;right:15%;width:154px;height:143px;transform:rotate(8deg);transition:transform .5s}
.destination-resources:hover .resources-visual{transform:rotate(2deg) translateY(-5px)}
.paper{position:absolute;width:110px;height:137px;border:1px solid #cfc5c8;border-radius:2px;background:#fff;box-shadow:3px 6px 12px #69585a17}
.paper-back{top:2px;left:15px;transform:rotate(-13deg);background:#e4d4db}.paper-mid{top:0;left:27px;transform:rotate(6deg);background:#e6dcea}.paper-front{top:7px;left:20px;display:flex;flex-direction:column;padding:11px;background:#fbfaf6}
.paper-kicker{font:600 7px ui-monospace,SFMono-Regular,Menlo,monospace;color:#8b668e}.paper-symbol{margin:auto 0;color:#734e7d;font-size:32px;font-weight:300}.paper-rule{height:1px;background:#bdb4b6}.paper-label{margin-top:5px;font:600 6px ui-monospace,SFMono-Regular,Menlo,monospace;color:#94848a}
.destination-about{background:#edf0ed}
.about-visual{position:absolute;top:18px;right:11%;width:190px;height:150px}
.about-ring{position:absolute;border:1px solid #b6c5bb;border-radius:50%;transition:transform .6s}.ring-outer{top:-10px;left:5px;width:165px;height:165px}.ring-inner{top:13px;left:29px;width:118px;height:118px;border-color:#d4ded5}.destination-about:hover .ring-outer{transform:rotate(25deg) scale(1.04)}.destination-about:hover .ring-inner{transform:scale(.93)}
.about-monogram{position:absolute;top:18px;left:53px;color:#61856c;font:italic 86px/1 Georgia,serif}.about-tick{position:absolute;width:8px;height:8px;border-radius:50%;background:#b887ba}.tick-one{top:6px;left:144px}.tick-two{top:131px;left:13px;background:#86ab8e}
.manifesto-section{background:#fff;padding:108px 24px 118px}
.manifesto-inner{display:grid;grid-template-columns:210px 1fr;gap:30px}
.manifesto-inner>.section-index{align-self:start;margin-top:10px}
.manifesto-content{border-top:1px solid #e1dbe2;padding-top:29px}
.manifesto-small{margin:0 0 40px;color:#938897;font:600 11px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em}
.manifesto-content h2{margin:0;font-size:clamp(54px,8vw,118px);line-height:1.24;font-weight:500;letter-spacing:0}.manifesto-content h2 span{color:#b783c5}
.manifesto-bottom{display:flex;align-items:end;justify-content:space-between;gap:35px;margin-top:46px}.manifesto-bottom p{max-width:465px;margin:0;color:#6f6572;font-size:15px;line-height:1.9}.manifesto-mark{color:#ded1e1;font:italic 92px/.8 Georgia,serif}.manifesto-mark span{color:#b783c5}
@media(max-width:850px){.explore-section{padding:88px 20px 100px}.heading-row{align-items:start;flex-direction:column;gap:17px}.section-intro{max-width:480px}.destination-grid{grid-template-columns:1fr 1fr;grid-template-rows:385px 290px}.destination-tools{grid-column:span 2;grid-row:auto;min-height:0}.tools-visual{top:70px;right:5%;left:auto;width:min(58%,410px)}.manifesto-inner{grid-template-columns:1fr;gap:32px}}
@media(min-width:621px) and (max-width:850px){.destination-tools .destination-copy{max-width:36%}.tools-visual{width:51%}}
@media(max-width:620px){.explore-section{padding:74px 18px 84px}.section-heading{margin-bottom:37px}.heading-row{margin-top:24px;gap:16px}.heading-row h2{font-size:42px}.section-intro{font-size:13px}.destination-grid{display:flex;flex-direction:column;gap:12px}.destination{min-height:308px;padding:21px}.destination-tools{min-height:415px}.tools-visual{top:63px;left:10%;right:auto;width:77%;height:198px}.tools-window{height:168px}.visual-tag{font-size:8px}.tag-two{top:125px}.tag-three{bottom:1px}.destination-resources,.destination-about{min-height:290px}.resources-visual{right:13%;top:36px;transform:scale(.85) rotate(8deg);transform-origin:top right}.destination-resources:hover .resources-visual{transform:scale(.85) rotate(2deg)}.about-visual{right:7%;top:15px;transform:scale(.82);transform-origin:top right}.destination-title{font-size:23px}.manifesto-section{padding:76px 18px 88px}.manifesto-small{margin-bottom:28px;font-size:9px}.manifesto-content h2{font-size:clamp(48px,12vw,70px)}.manifesto-bottom{align-items:start;margin-top:32px}.manifesto-bottom p{font-size:13px}.manifesto-mark{font-size:66px}}
@media(prefers-reduced-motion:reduce){.destination,.destination-arrow,.destination-link span,.tools-visual,.resources-visual,.about-ring{transition:none!important}}
</style>
