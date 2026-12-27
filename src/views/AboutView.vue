<script setup>
import { computed } from 'vue'
import { profile } from '../data/mock'
import PageHeading from '../components/PageHeading.vue'
import UiIcon from '../components/UiIcon.vue'

const avatarInitial = computed(() => (profile.nickname || '站').slice(0, 1))
const hasContacts = computed(() => profile.contacts?.some((contact) => contact.url))
</script>

<template>
  <div class="about-page">
    <PageHeading eyebrow="ABOUT" title="个人介绍" description="关于站长的经历、技能与项目。具体资料待完善。" />

    <div class="about-layout">
      <div class="about-main">
        <section class="panel identity-panel" aria-labelledby="identity-title">
          <div class="identity-band" aria-hidden="true"></div>
          <div class="identity-content">
            <div class="identity-avatar" role="img" aria-label="站长头像占位">{{ avatarInitial }}</div>
            <div class="identity-copy">
              <div class="identity-title-row">
                <h2 id="identity-title">{{ profile.nickname }}</h2>
                <span class="badge">资料待完善</span>
              </div>
              <p class="identity-role">{{ profile.title }}</p>
              <p class="identity-bio">{{ profile.bio }}</p>
              <p class="identity-location"><UiIcon name="user" :size="15" /> 所在地：{{ profile.location }}</p>
            </div>
          </div>
        </section>

        <section class="panel section-panel" aria-labelledby="experience-title">
          <div class="section-heading">
            <span class="section-heading-icon"><UiIcon name="clock" :size="18" /></span>
            <div>
              <h2 id="experience-title">学习与项目经历</h2>
              <p>经历内容由站长提供后更新</p>
            </div>
          </div>
          <div v-if="profile.experience?.length" class="timeline">
            <article v-for="entry in profile.experience" :key="`${entry.period}-${entry.title}`" class="timeline-item">
              <div class="timeline-marker" aria-hidden="true"></div>
              <div class="timeline-copy">
                <span class="timeline-period">{{ entry.period }}</span>
                <h3>{{ entry.title }}</h3>
                <p>{{ entry.description }}</p>
              </div>
            </article>
          </div>
          <div v-else class="placeholder-line">经历资料待补充</div>
        </section>

        <section class="panel section-panel" aria-labelledby="projects-title">
          <div class="section-heading">
            <span class="section-heading-icon"><UiIcon name="box" :size="18" /></span>
            <div>
              <h2 id="projects-title">代表项目</h2>
              <p>项目介绍和真实链接待补充</p>
            </div>
          </div>
          <div v-if="profile.projects?.length" class="projects-grid">
            <article v-for="project in profile.projects" :key="project.id" class="project-card">
              <div class="project-cover" :class="project.coverClass" role="img" :aria-label="`${project.name}示意配图`">
                <span class="project-cover-label">PROJECT / PREVIEW</span>
                <span class="project-cover-grid" aria-hidden="true"></span>
                <span class="project-cover-icon"><UiIcon name="code" :size="30" /></span>
              </div>
              <div class="project-copy">
                <h3>{{ project.name }}</h3>
                <p>{{ project.description }}</p>
                <div v-if="project.technologies?.length" class="tech-list" aria-label="使用技术">
                  <span v-for="technology in project.technologies" :key="technology" class="tech-tag">{{ technology }}</span>
                </div>
                <a v-if="project.url" class="project-link" :href="project.url" target="_blank" rel="noopener noreferrer">
                  查看项目 <UiIcon name="arrow-right" :size="15" />
                </a>
                <span v-else class="project-unavailable">项目链接待补充</span>
              </div>
            </article>
          </div>
          <div v-else class="placeholder-line">项目资料待补充</div>
        </section>
      </div>

      <aside class="about-sidebar" aria-label="站长资料侧栏">
        <section class="panel sidebar-panel" aria-labelledby="skills-title">
          <div class="sidebar-heading"><UiIcon name="code" :size="17" /><h2 id="skills-title">技能方向</h2></div>
          <template v-if="profile.skills?.length">
            <div v-for="skillGroup in profile.skills" :key="skillGroup.group" class="skill-group">
              <h3>{{ skillGroup.group }}</h3>
              <div class="skill-tags">
                <span v-for="item in skillGroup.items" :key="item" class="skill-tag">{{ item }}</span>
              </div>
            </div>
          </template>
          <p v-else class="sidebar-placeholder">技能方向待补充</p>
        </section>

        <section class="panel sidebar-panel" aria-labelledby="contacts-title">
          <div class="sidebar-heading"><UiIcon name="mail" :size="17" /><h2 id="contacts-title">联系方式</h2></div>
          <div v-if="hasContacts" class="contact-list">
            <a v-for="contact in profile.contacts.filter((item) => item.url)" :key="contact.url" :href="contact.url" target="_blank" rel="noopener noreferrer" class="contact-link">
              {{ contact.label }} <UiIcon name="arrow-right" :size="15" />
            </a>
          </div>
          <p v-else class="sidebar-placeholder">邮箱与外部账号待站长提供。</p>
        </section>

        <div class="sidebar-note"><UiIcon name="check" :size="16" /><span>此页展示站长资料，与登录用户的账户资料分开。</span></div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.about-page { --about-line: #e6dfe8; --about-muted: #827887; padding-bottom: 64px; }
.about-layout { display: grid; grid-template-columns: minmax(0, 1fr) 280px; align-items: start; gap: 38px; }
.about-main, .about-sidebar { display: grid; gap: 34px; min-width: 0; }
.about-main > .panel + .panel, .about-sidebar > .panel + .panel { margin-top: 0; }
.identity-panel { position: relative; isolation: isolate; border-color: #e7dce9; background: #f5eef5; }
.identity-band { position: absolute; inset: 0 0 auto; height: 100%; z-index: -1; overflow: hidden; background: radial-gradient(circle at 80% 8%, #fff0db 0, #f3e3eb 31%, #efe9f3 58%, #f6f3f4 100%); }
.identity-band::before { content: ''; position: absolute; inset: 0; opacity: .38; background-image: linear-gradient(#bcacca30 1px, transparent 1px), linear-gradient(90deg, #bcacca30 1px, transparent 1px); background-size: 46px 46px; mask-image: linear-gradient(90deg, transparent, #000 38%, #000 85%, transparent); }
.identity-band::after { content: ''; position: absolute; width: 290px; height: 290px; right: 0; top: -155px; border: 1px solid #c7a5c65c; border-radius: 50%; box-shadow: 0 0 0 34px #fff5, 0 0 0 35px #c7a5c62d, 0 0 0 68px #fff4, 0 0 0 69px #c7a5c624; }
.identity-content { display: flex; align-items: flex-start; gap: 25px; padding: 42px 38px 45px; }
.identity-avatar { display: grid; place-items: center; flex: 0 0 88px; width: 88px; height: 88px; border: 1px solid #cba8d1; border-radius: 50%; background: #fff9; color: #745382; font: italic 47px/1 Georgia, serif; box-shadow: 0 12px 32px #64467413; }
.identity-copy { min-width: 0; padding-top: 3px; }
.identity-title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
.identity-title-row h2 { font-size: 30px; font-weight: 500; color: #2b2034; }
.identity-role { margin-top: 4px; color: #8a6894; font-size: 12px; letter-spacing: .1em; }
.identity-bio { max-width: 560px; margin: 21px 0; color: #5e5662; font-size: 14px; line-height: 1.9; }
.identity-location { display: inline-flex; align-items: center; gap: 6px; padding-top: 13px; border-top: 1px solid #bba7be73; color: #817383; font-size: 11px; }
.section-panel { border: 0; border-top: 1px solid var(--about-line); border-radius: 0; background: transparent; padding: 4px 0 0; overflow: visible; }
.section-heading { display: flex; gap: 13px; align-items: center; padding: 20px 0 21px; }
.section-heading-icon { display: grid; place-items: center; width: 35px; height: 35px; border: 1px solid #e4d2e9; border-radius: 5px; color: #985ba9; background: #f7f0f9; }
.section-heading h2 { font-size: 19px; font-weight: 500; color: #2b2034; }
.section-heading p { margin-top: 4px; color: var(--about-muted); font-size: 11px; }
.timeline { padding: 5px 0 7px 5px; }
.timeline-item { position: relative; display: flex; gap: 22px; }
.timeline-item:not(:last-child) { padding-bottom: 26px; }
.timeline-item:not(:last-child)::before { content: ''; position: absolute; top: 16px; bottom: 0; left: 4px; width: 1px; background: #d4c2d9; }
.timeline-marker { z-index: 1; width: 9px; height: 9px; flex: 0 0 9px; margin-top: 6px; border: 2px solid #b77fc4; border-radius: 50%; background: #faf9f6; box-shadow: 0 0 0 4px #f4eaf5; }
.timeline-copy { flex: 1; min-width: 0; }
.timeline-period { color: #9a6fa4; font: 600 10px ui-monospace, monospace; letter-spacing: .08em; }
.timeline-copy h3 { margin: 7px 0; font-size: 16px; font-weight: 500; color: #3a2a42; }
.timeline-copy p { color: #706674; font-size: 13px; line-height: 1.8; }
.projects-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; padding-top: 4px; }
.project-card { overflow: hidden; border: 1px solid var(--about-line); border-radius: 6px; background: #fff; transition: border-color .2s, transform .2s, box-shadow .2s; }
.project-card:hover { border-color: #c9a8d0; box-shadow: 0 13px 29px #573d6014; transform: translateY(-2px); }
.project-cover { position: relative; height: 145px; overflow: hidden; background: #f0e9f2; }
.project-two { background: #e9eee9; }
.project-cover-grid { position: absolute; inset: 0; opacity: .55; background-image: linear-gradient(#ffffff80 1px, transparent 1px), linear-gradient(90deg, #ffffff80 1px, transparent 1px); background-size: 29px 29px; }
.project-cover::after { content: ''; position: absolute; width: 165px; height: 165px; right: 45px; top: -30px; border: 1px solid #b597c899; border-radius: 50%; box-shadow: 0 0 0 24px #fff5, 0 0 0 25px #b597c855; }
.project-two::after { border-color: #93b39a99; box-shadow: 0 0 0 24px #fff5, 0 0 0 25px #93b39a55; }
.project-cover-label { position: absolute; top: 16px; left: 17px; z-index: 1; color: #826a89; font: 600 9px ui-monospace, monospace; letter-spacing: .12em; }
.project-cover-icon { position: absolute; right: 27px; bottom: 15px; z-index: 1; display: grid; place-items: center; width: 55px; height: 55px; border: 1px solid #dac8e0; border-radius: 6px; background: #fff9; color: #895b9a; box-shadow: 0 12px 24px #61496b1c; }
.project-two .project-cover-icon { border-color: #cbddce; color: #62856b; }
.project-copy { padding: 20px; }
.project-copy h3 { margin-bottom: 8px; color: #302537; font-size: 16px; font-weight: 500; }
.project-copy p { min-height: 3.4em; color: #746b76; line-height: 1.7; font-size: 12px; }
.tech-list, .skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
.tech-list { margin-top: 15px; }
.tech-tag, .skill-tag { padding: 5px 8px; border: 1px solid #e7dce9; border-radius: 3px; background: #f9f5fa; color: #795d82; font-size: 10px; }
.project-link, .project-unavailable { display: inline-flex; align-items: center; gap: 5px; margin-top: 17px; font-size: 11px; }
.project-link { color: #79518a; font-weight: 600; }
.project-link:hover { text-decoration: underline; }
.project-unavailable { color: #a498a5; }
.placeholder-line { padding: 24px 0 5px; color: var(--about-muted); font-size: 13px; }
.sidebar-panel { padding: 4px 22px 21px; border-color: #e9e0e9; background: #fffdfa; }
.sidebar-panel:nth-child(2) { background: #f2f6f1; border-color: #dfe8df; }
.sidebar-heading { display: flex; gap: 9px; align-items: center; padding: 18px 0 14px; border-bottom: 1px solid var(--about-line); color: #9365a0; }
.sidebar-panel:nth-child(2) .sidebar-heading { border-color: #d9e2d9; color: #64816c; }
.sidebar-heading h2 { color: #372c3c; font-size: 14px; font-weight: 500; }
.skill-group { padding-top: 18px; }
.skill-group h3 { margin-bottom: 10px; color: #857a87; font-size: 10px; font-weight: 600; letter-spacing: .04em; }
.sidebar-placeholder { margin-top: 16px; color: #747d74; line-height: 1.75; font-size: 12px; }
.contact-list { display: grid; gap: 7px; padding-top: 14px; }
.contact-link { display: flex; justify-content: space-between; gap: 10px; color: #54725d; font-size: 12px; }
.contact-link:hover { text-decoration: underline; }
.sidebar-note { display: flex; align-items: flex-start; gap: 9px; color: #817786; font-size: 11px; line-height: 1.7; }
.sidebar-note :deep(svg) { flex: 0 0 16px; margin-top: 2px; color: #8ea893; }
@media (max-width: 900px) { .about-layout { grid-template-columns: minmax(0, 1fr) 230px; gap: 25px; } .identity-content { padding: 34px 26px; } .projects-grid { grid-template-columns: 1fr; } .project-copy p { min-height: 0; } }
@media (max-width: 700px) { .about-layout { grid-template-columns: 1fr; } .about-sidebar { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; } .sidebar-note { grid-column: 1 / -1; } .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .about-page { padding-bottom: 36px; } .about-main { gap: 28px; } .identity-content { padding: 30px 23px; gap: 17px; } .identity-avatar { flex-basis: 62px; width: 62px; height: 62px; font-size: 36px; } .identity-title-row h2 { font-size: 24px; } .identity-bio { margin: 15px 0; font-size: 12px; } .projects-grid, .about-sidebar { grid-template-columns: 1fr; } .project-cover { height: 130px; } .project-copy p { min-height: 0; } }
@media (max-width: 360px) { .identity-content { flex-direction: column; } .identity-avatar { flex-basis: 62px; } }
@media (prefers-reduced-motion: reduce) { .project-card { transition: none; } }
</style>
