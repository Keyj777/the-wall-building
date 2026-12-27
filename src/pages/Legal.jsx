import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import useLocale from '../hooks/useLocale'

const content = {
  privacy: {
    title: {
      uk: 'Політика конфіденційності',
      en: 'Privacy policy',
      ru: 'Политика конфиденциальности',
      ar: 'سياسة الخصوصية',
    },
    desc: {
      uk: 'Як ми збираємо, використовуємо та захищаємо ваші персональні дані.',
      en: 'How we collect, use and protect your personal data.',
      ru: 'Как мы собираем, используем и защищаем ваши персональные данные.',
      ar: 'كيف نجمع بياناتكم الشخصية ونستخدمها ونحميها وفق أعلى معايير الأمان.',
    },
    sections: [
      {
        h: { uk: 'Які дані ми збираємо', en: 'What data we collect', ru: 'Какие данные мы собираем', ar: 'البيانات التي نقوم بجمعها' },
        p: {
          uk: 'Імʼя, телефон, email та повідомлення, які ви залишаєте через форму заявки, а також знеособлену статистику відвідувань.',
          en: 'Your name, phone, email and message left via the request form, plus anonymous visit statistics.',
          ru: 'Имя, телефон, email и сообщение, которые вы оставляете через форму заявки, а также обезличенную статистику посещений.',
          ar: 'الاسم، ورقم الهاتف، والبريد الإلكتروني، وتفاصيل المشروع التي ترسلونها عبر نماذج التواصل، بالإضافة إلى إحصاءات التصفح المجهولة الهوية.',
        },
      },
      {
        h: { uk: 'Як ми використовуємо дані', en: 'How we use the data', ru: 'Как мы используем данные', ar: 'كيفية استخدام البيانات' },
        p: {
          uk: 'Виключно для звʼязку з вами щодо вашого запиту та покращення сервісу. Ми не передаємо ваші дані третім сторонам для маркетингу.',
          en: 'Solely to contact you about your request and to improve the service. We don’t share your data with third parties for marketing.',
          ru: 'Исключительно для связи с вами по вашему запросу и улучшения сервиса. Мы не передаём ваши данные третьим лицам для маркетинга.',
          ar: 'تُستخدم بياناتكم حصراً للتواصل معكم بخصوص طلبكم وتحسين جودة خدماتنا، ولا نشاركها إطلاقاً مع أطراف خارجية لأغراض تسويقية.',
        },
      },
      {
        h: { uk: 'Зберігання та захист', en: 'Storage and protection', ru: 'Хранение и защита', ar: 'حفظ البيانات وحمايتها' },
        p: {
          uk: 'Дані зберігаються на захищених серверах і доступні лише уповноваженим співробітникам. Ми вживаємо технічних та організаційних заходів для їх захисту.',
          en: 'Data is kept on secure servers and accessible only to authorised staff. We apply technical and organisational measures to protect it.',
          ru: 'Данные хранятся на защищённых серверах и доступны только уполномоченным сотрудникам. Мы применяем технические и организационные меры для их защиты.',
          ar: 'تُحفظ البيانات على خوادم مؤمّنة ولا يطّلع عليها سوى الموظفين المخوّلين، مع تطبيق إجراءات تقنية وتنظيمية صارمة لحمايتها.',
        },
      },
      {
        h: { uk: 'Ваші права', en: 'Your rights', ru: 'Ваши права', ar: 'حقوقكم القانونية' },
        p: {
          uk: 'Ви можете запросити доступ, виправлення або видалення своїх даних, написавши нам на email, вказаний у контактах.',
          en: 'You can request access to, correction of, or deletion of your data by emailing us at the address in Contacts.',
          ru: 'Вы можете запросить доступ, исправление или удаление своих данных, написав нам на email, указанный в контактах.',
          ar: 'يحق لكم في أي وقت طلب الاطلاع على بياناتكم أو تصحيحها أو حذفها عبر مراسلتنا على البريد الإلكتروني الموضح في صفحة التواصل.',
        },
      },
    ],
  },
  cookies: {
    title: {
      uk: 'Політика щодо cookie',
      en: 'Cookie policy',
      ru: 'Политика в отношении cookie',
      ar: 'سياسة ملفات تعريف الارتباط (Cookies)',
    },
    desc: {
      uk: 'Які файли cookie ми використовуємо та як ними керувати.',
      en: 'Which cookies we use and how to manage them.',
      ru: 'Какие файлы cookie мы используем и как ими управлять.',
      ar: 'أنواع ملفات تعريف الارتباط التي نستخدمها وكيفية التحكم في تفضيلاتكم.',
    },
    sections: [
      {
        h: { uk: 'Що таке cookie', en: 'What cookies are', ru: 'Что такое cookie', ar: 'ما هي ملفات تعريف الارتباط؟' },
        p: {
          uk: 'Cookie — це невеликі текстові файли, які зберігаються у вашому браузері та допомагають сайту працювати коректно.',
          en: 'Cookies are small text files stored in your browser that help the site work correctly.',
          ru: 'Cookie — это небольшие текстовые файлы, которые хранятся в вашем браузере и помогают сайту работать корректно.',
          ar: 'هي ملفات نصية صغيرة تُحفظ في متصفحكم وتساعد الموقع على العمل بكفاءة وتذكر تفضيلات اللغة والعرض.',
        },
      },
      {
        h: { uk: 'Які cookie ми використовуємо', en: 'Which cookies we use', ru: 'Какие cookie мы используем', ar: 'ما الملفات التي نستخدمها؟' },
        p: {
          uk: 'Технічні (необхідні для роботи сайту) та аналітичні (знеособлена статистика відвідувань). Аналітика вмикається лише після вашої згоди.',
          en: 'Technical ones (required for the site) and analytics ones (anonymous visit stats). Analytics only loads after your consent.',
          ru: 'Технические (необходимые для работы сайта) и аналитические (обезличенная статистика посещений). Аналитика включается только после вашего согласия.',
          ar: 'نستخدم ملفات تقنية ضرورية لتشغيل الموقع، وملفات تحليلية مجهولة الهوية لقياس الأداء ولا تُفعّل إلا بعد موافقتكم الصريحة.',
        },
      },
      {
        h: { uk: 'Керування cookie', en: 'Managing cookies', ru: 'Управление cookie', ar: 'إدارة تفضيلات ملفات الارتباط' },
        p: {
          uk: 'Ви можете прийняти або відхилити аналітичні cookie у банері згоди, а також очистити їх у налаштуваннях браузера в будь-який момент.',
          en: 'You can accept or decline analytics cookies in the consent banner, and clear them in your browser settings at any time.',
          ru: 'Вы можете принять или отклонить аналитические cookie в баннере согласия, а также очистить их в налаштуваннях браузера в любой момент.',
          ar: 'يمكنكم قبول أو رفض ملفات التحليل من خلال شريط الموافقة، كما يمكنكم مسحها أو تعديلها من إعدادات المتصفح في أي وقت.',
        },
      },
    ],
  },
}

export default function Legal({ kind = 'privacy' }) {
  const { loc } = useLocale()
  const data = content[kind] || content.privacy
  const path = kind === 'cookies' ? '/cookies' : '/privacy'
  const crumbs = [{ label: loc(data.title) }]

  return (
    <PageWrap>
      <Seo title={loc(data.title)} description={loc(data.desc)} path={path} crumbs={crumbs} />
      <PageHero
        kicker={loc({ uk: 'Юридична інформація', en: 'Legal', ru: 'Юридическая информация', ar: 'المعلومات القانونية' })}
        title={loc(data.title)}
        text={loc(data.desc)}
        image="/img/int-3.jpg"
        crumbs={crumbs}
      />
      <section className="section">
        <div className="container article">
          {data.sections.map((s, i) => (
            <Reveal className="legal__block" key={s.h.uk} delay={(i % 4) * 0.05}>
              <h2 className="legal__h">{loc(s.h)}</h2>
              <p className="article__p">{loc(s.p)}</p>
            </Reveal>
          ))}
          <p className="legal__updated">{loc({ uk: 'Оновлено: червень 2026', en: 'Updated: June 2026', ru: 'Обновлено: июнь 2026', ar: 'آخر تحديث: يونيو 2026' })}</p>
        </div>
      </section>
    </PageWrap>
  )
}
