import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import TeamCard from '../components/TeamCard'
import Stats from '../components/Stats'
import Banner from '../components/Banner'
import CTA from '../components/CTA'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import useLocale from '../hooks/useLocale'
import { team } from '../data/team'

const culture = [
  {
    title: { uk: 'Майстерність', en: 'Craft', ru: 'Мастерство', ar: 'الإتقان الحرفي' },
    text: {
      uk: 'Ми пишаємось деталями, яких не видно, але які тримають якість.',
      en: 'We take pride in the details no one sees — the ones that hold the quality together.',
      ru: 'Мы гордимся деталями, которых не видно, но которые держат качество.',
      ar: 'نفخر بدقة التفاصيل المخفية التي تصنع متانة البناء واستدامته الفعلية.',
    },
  },
  {
    title: { uk: 'Чесність', en: 'Honesty', ru: 'Честность', ar: 'النزاهة والوضوح' },
    text: {
      uk: 'Прозорі бюджети та реальні строки — навіть коли це незручно.',
      en: 'Transparent budgets and realistic timelines — even when that’s inconvenient.',
      ru: 'Прозрачные бюджеты и реальные сроки — даже когда это неудобно.',
      ar: 'ميزانيات واضحة وجداول زمنية واقعية منذ البداية دون وعود غير مدروسة.',
    },
  },
  {
    title: { uk: 'Турбота', en: 'Care', ru: 'Забота', ar: 'العناية بالمشروع' },
    text: {
      uk: 'Ставимось до обʼєкта клієнта так, ніби будуємо для себе.',
      en: 'We treat a client’s project as if we were building it for ourselves.',
      ru: 'Относимся к объекту клиента так, будто строим для себя.',
      ar: 'نتعامل مع عقار كل عميل بالعناية والدقة نفسها كما لو كنا نبنيه لأنفسنا.',
    },
  },
  {
    title: { uk: 'Розвиток', en: 'Growth', ru: 'Развитие', ar: 'التطور والابتكار' },
    text: {
      uk: 'Вчимось, тестуємо матеріали й технології, ростемо разом.',
      en: 'We learn, test materials and tech, and grow together.',
      ru: 'Учимся, тестируем материалы и технологии, растём вместе.',
      ar: 'نواكب أحدث تقنيات البناء والمواد المعمارية ونختبرها ميدانياً باستمرار.',
    },
  },
]

export default function Team() {
  const { loc } = useLocale()
  const crumbs = [{ label: loc({ uk: 'Команда', en: 'Team', ru: 'Команда', ar: 'الفريق' }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({
          uk: 'Команда архітекторів та інженерів',
          en: 'Team of Architects & Engineers',
          ru: 'Команда инженеров и архитекторов',
          ar: 'فريق العمل الهندسي والمعماري',
        })}
        description={loc({
          uk: 'Інженери, архітектори та менеджери, що ведуть ваш проєкт від ідеї до ключів.',
          en: 'Engineers, architects and managers who take your project from idea to keys.',
          ru: 'Инженеры, архитекторы и менеджеры, которые ведут ваш проект от идеи до ключей.',
          ar: 'مهندسون ومعماريون ومديرو مشاريع يقودون مشروعكم من الفكرة الأولية حتى استلام المفاتيح.',
        })}
        path="/team"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ uk: 'Команда', en: 'Team', ru: 'Команда', ar: 'فريق العمل' })}
        title={loc({
          uk: 'Люди, які будують The Wall Building',
          en: 'The people who build The Wall Building',
          ru: 'Люди, которые строят The Wall Building',
          ar: 'الخبراء الذين يصنعون مشاريع The Wall Building',
        })}
        text={loc({
          uk: 'Інженери, архітектори та менеджери, що ведуть ваш проєкт від ідеї до ключів.',
          en: 'Engineers, architects and managers who take your project from idea to keys.',
          ru: 'Инженеры, архитекторы и менеджеры, которые ведут ваш проект от идеи до ключей.',
          ar: 'فريق متكامل من المهندسين والمعماريين ومديري المشاريع من الفكرة حتى التسليم.',
        })}
        image="/img/office-prohub.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container">
          <ul className="team-grid">
            {loc(team).map((m, i) => <TeamCard key={m.name} member={m} index={i} headingTag="h2" />)}
          </ul>
        </div>
      </section>

      <Stats />

      {/* Culture / values */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ uk: 'Культура', en: 'Culture', ru: 'Культура', ar: 'ثقافة العمل' })}
            title={loc({ uk: 'У що ми віримо', en: 'What we believe', ru: 'Во что мы верим', ar: 'المبادئ التي نعمل بها' })}
            align="center"
          />
          <ul className="values-grid">
            {culture.map((c, i) => (
              <Reveal as="li" className="value-card" key={c.title.uk} delay={(i % 4) * 0.07}>
                <span className="value-card__mark" aria-hidden="true">✦</span>
                <h3 className="value-card__title">{loc(c.title)}</h3>
                <p className="value-card__text">{loc(c.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Banner
        kicker={loc({ uk: 'Карʼєра', en: 'Careers', ru: 'Карьера', ar: 'الفرص الوظيفية' })}
        title={loc({ uk: 'Шукаємо тих, хто будує краще', en: 'We’re looking for people who build better', ru: 'Ищем тех, кто строит лучше', ar: 'نبحث عن الكفاءات الهندسية المتميزة' })}
        text={loc({
          uk: 'Відкриті до інженерів, прорабів і дизайнерів, які люблять свою справу. Надішліть резюме — поспілкуємось.',
          en: 'Open to engineers, site managers and designers who love what they do. Send your CV — let’s talk.',
          ru: 'Открыты для инженеров, прорабов и дизайнеров, которые любят своё дело. Пришлите резюме — пообщаемся.',
          ar: 'نرحب بانضمام المهندسين ومديري المواقع والمصممين الشغوفين بإتقان التفاصيل. أرسلوا سيرتكم الذاتية للتواصل.',
        })}
        btn={loc({ uk: 'Надіслати резюме', en: 'Send your CV', ru: 'Отправить резюме', ar: 'إرسال السيرة الذاتية' })}
        to="/contacts"
      />

      <CTA />
    </PageWrap>
  )
}
