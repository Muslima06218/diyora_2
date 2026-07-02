import { Reveal } from '../useReveal.jsx'
import SectionHead from './SectionHead.jsx'
import OpenBadge from './OpenBadge.jsx'
import { useT } from '../i18n/I18nContext.jsx'

export default function Location({ settings = {} }) {
  const t = useT()
  const directions = settings.map_directions || 'https://yandex.com/maps/?rtext=~41.32732108170748%2C69.24815438801856&rtt=auto&z=17'
  const embed = settings.map_embed || 'https://yandex.com/map-widget/v1/?ll=69.24815438801856%2C41.32732108170748&z=17&pt=69.24815438801856%2C41.32732108170748%2Cpm2rdm'
  const address = settings.address || "Abdulla Qodiriy ko'chasi 21, Toshkent, O'zbekiston 100128"
  const handle = settings.instagram_handle || '@himart.uz'
  const website = (settings.website || 'https://himart.uz').replace(/^https?:\/\//, '')

  return (
    <section id="location" className="py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-[1180px] px-[22px]">
        <SectionHead kicker={t('location.kicker')} title={t('location.title')} desc={t('location.desc')} />

        <div className="grid items-stretch gap-[34px] md:grid-cols-2">
          <Reveal className="flex flex-col gap-4">
            <InfoCard ic="📍" title={t('location.address_t')}>{address}</InfoCard>

            <div className="flex items-start gap-4 rounded-[16px] border border-ink/5 bg-white px-6 py-[22px] shadow-soft">
              <div className="grid h-12 w-12 flex-none place-items-center rounded-[14px] bg-gradient-to-br from-orange-brand to-orange-deep text-[1.3rem] text-white">🕒</div>
              <div className="flex-1">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-[1.05rem] font-extrabold">{t('location.hours_t')}</h4>
                  <OpenBadge settings={settings} />
                </div>
                <div className="flex justify-between py-0.5 text-[0.92rem]">
                  <span>{t('location.weekday')}</span>
                  <b>{settings.hours_weekday || '10:00 – 22:00'}</b>
                </div>
                <div className="flex justify-between py-0.5 text-[0.92rem]">
                  <span>{t('location.weekend')}</span>
                  <b>{settings.hours_weekend || '11:00 – 23:00'}</b>
                </div>
              </div>
            </div>

            <InfoCard ic="📞" title={t('location.contact_t')}>
              Instagram DM: {handle}<br />{website}
            </InfoCard>

            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-grad inline-flex items-center justify-center gap-2.5 rounded-full px-[26px] py-[15px] text-[1rem] font-bold transition hover:-translate-y-[3px]"
            >
              {t('location.directions')}
            </a>
          </Reveal>

          <Reveal className="flex min-h-[440px] flex-col overflow-hidden rounded-[24px] shadow-[0_24px_60px_-30px_rgba(26,20,16,0.55)]">
            <iframe
              title="HiMart joylashuvi xaritada"
              src={embed}
              loading="lazy"
              allowFullScreen
              className="min-h-[300px] w-full flex-1 border-0"
            />
            <div className="relative border-t-2 border-ink">
              <img src="assets/storefront.jpg" alt="HiMart do'koni — to'q sariq HI MART belgisi bilan" className="h-[150px] w-full object-cover" />
              <span className="absolute bottom-2.5 left-3 rounded-[10px] bg-ink px-3 py-1.5 font-han text-[0.85rem] text-white">HI MART</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function InfoCard({ ic, title, children }) {
  return (
    <div className="flex items-start gap-4 rounded-[16px] border border-ink/5 bg-white px-6 py-[22px] shadow-soft">
      <div className="grid h-12 w-12 flex-none place-items-center rounded-[14px] bg-gradient-to-br from-orange-brand to-orange-deep text-[1.3rem] text-white">{ic}</div>
      <div>
        <h4 className="mb-0.5 text-[1.05rem] font-extrabold">{title}</h4>
        <p className="text-[0.95rem] text-ink-soft">{children}</p>
      </div>
    </div>
  )
}
