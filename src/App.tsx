import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, List, MapPin, Sparkle, SwimmingPool, X } from '@phosphor-icons/react'
import { tr, trArr, trObjArr, type Lang } from './i18n'

type FaqItem = { q: string; a: string }
type Room = { name: string; price: string; text: string; features: string[] }
type Item = { title: string; text: string }

const ROOM_IMAGES = [
  'https://images.pexels.com/photos/17735412/pexels-photo-17735412/free-photo-of-modern-hotel-bedroom.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/34496715/pexels-photo-34496715/free-photo-of-luxury-hotel-room-interior-in-dubai.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/26859049/pexels-photo-26859049/free-photo-of-luxurious-bedroom-with-hot-tub-and-balcony-in-hotel.jpeg?cs=tinysrgb&dpr=1&w=500',
]

const GALLERY_IMAGES = [
  'https://images.pexels.com/photos/33136858/pexels-photo-33136858/free-photo-of-elegant-courtyard-with-modern-white-furniture.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/2259226/pexels-photo-2259226.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/14547139/pexels-photo-14547139.jpeg?cs=tinysrgb&dpr=1&w=500',
]

function Tagline({ text }: { text: string }) {
  const words = text.split(' ')
  const [visible, setVisible] = useState(0)
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let i = 0
        const t = setInterval(() => { i += 1; setVisible(i); if (i >= words.length) clearInterval(t) }, 90)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <p ref={ref} className="heading-3 max-w-[680px] mx-auto text-center" aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="motion-base inline-block" style={{ opacity: i < visible ? 1 : 0.3 }}>{w}{i < words.length - 1 ? '\u00a0' : ''}</span>
      ))}
    </p>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('040-lang') === 'ar' ? 'ar' : 'en'))
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [modal, setModal] = useState<'privacy' | 'terms' | null>(null)
  const [cookie, setCookie] = useState(() => localStorage.getItem('040-cookie') !== null)
  const [form, setForm] = useState({ name: '', email: '', checkin: '', checkout: '', room: '', guests: '2' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const t = useMemo(() => (p: string) => tr(lang, p), [lang])
  const rooms = trObjArr<Room>(lang, 'rooms.items')
  const amenities = trObjArr<Item>(lang, 'amenities.items')
  const experiences = trObjArr<Item>(lang, 'experiences.items')
  const faqs = trObjArr<FaqItem>(lang, 'faq.items')
  const galleryItems = trArr(lang, 'gallery.items')
  const roomOptions = trArr(lang, 'booking.rooms')

  useEffect(() => {
    localStorage.setItem('040-lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const navItems = [['#rooms', t('nav.rooms')], ['#amenities', t('nav.amenities')], ['#visit', t('nav.visit')], ['#faq', t('nav.faq')], ['#booking', t('nav.booking')]] as const

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = t('booking.errors.name')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t('booking.errors.email')
    const today = new Date(new Date().toDateString())
    if (!form.checkin || new Date(form.checkin) <= today) errs.checkin = t('booking.errors.date')
    if (!form.checkout || (form.checkin && new Date(form.checkout) <= new Date(form.checkin))) errs.checkout = t('booking.errors.checkout')
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  return (
    <div className="min-h-screen bg-[#131209] text-[#f5efe0] overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-[#c9a227] focus:text-black focus:px-4 focus:py-2">Skip to content</a>
      <header className="fixed top-4 inset-x-4 z-40 flex justify-center">
        <nav aria-label="Main" className="flex items-center gap-4 rounded-2xl bg-[#1f1f1f]/90 backdrop-blur px-4 py-2 border border-[#313131] max-w-full">
          <a href="#top" className="title-2 font-semibold shrink-0 flex items-center gap-2"><Sparkle size={22} className="text-[#c9a227]" /> The Aurelia</a>
          <div className="hidden md:flex items-center gap-4">
            {navItems.map(([href, label]) => <a key={href} href={href} className="body-6 text-[#d4d4d4] hover:text-white motion-hover">{label}</a>)}
          </div>
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm rounded-lg bg-[#c9a227] text-black px-3 py-2 active:scale-[0.98] motion-hover shrink-0">{t('nav.lang')}</button>
          <a href="#booking" className="button-sm hidden sm:inline-block rounded-lg border border-[#c9a227] text-[#c9a227] px-3 py-2 active:scale-[0.98] motion-hover">{t('nav.booking')}</a>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" className="md:hidden p-2 rounded-lg border border-[#313131]">{menuOpen ? <X size={20} /> : <List size={20} />}</button>
        </nav>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-[#131209]/95 backdrop-blur pt-24 px-8 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="heading-5 motion-base" style={{ transitionDelay: `${i * 60}ms` }}>{label}</a>
            ))}
          </div>
        </div>
      )}
      <main id="main">
        <section id="top" className="px-4 pt-32 pb-16 md:pt-40">
          <div className="max-w-[680px] mx-auto text-center">
            <p className="caption-4 text-[#c9a227] mb-4">{t('hero.eyebrow')}</p>
            <h1 className="heading-1 hero-gradient">{t('hero.title')}</h1>
            <p className="body-3 text-[#d4d4d4] mt-6">{t('hero.sub')}</p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a href="#booking" className="button-md rounded-xl bg-[#c9a227] text-black px-3 py-2 inline-flex items-center gap-2 active:scale-[0.98] motion-hover">{t('hero.cta')} <ArrowRight size={18} /></a>
              <a href="#rooms" className="button-md rounded-xl border border-[#c9a227] text-[#c9a227] px-3 py-2 active:scale-[0.98] motion-hover">{t('hero.secondary')}</a>
            </div>
            <p className="caption-2 text-[#9b9b9b] mt-6">{t('hero.proof')}</p>
          </div>
          <div className="max-w-4xl mx-auto mt-16 rounded-2xl border border-[#313131] bg-[#1f1f1f] p-8 md:p-12">
            <h2 className="heading-5">{t('story.title')}</h2>
            <p className="body-3 text-[#d4d4d4] mt-4">{t('story.sub')}</p>
          </div>
        </section>
        <section className="px-4 py-16 md:py-24"><Tagline text={t('tagline')} /></section>
        <section id="rooms" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('rooms.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('rooms.sub')}</p>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {rooms.map((r, i) => (
              <article key={r.name} className="rounded-2xl border border-[#313131] bg-[#1f1f1f] overflow-hidden flex flex-col motion-hover hover:bg-[#272727]">
                <div className="h-40 overflow-hidden"><img src={ROOM_IMAGES[i]} alt={r.name} loading="lazy" className="h-full w-full object-cover" /></div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="title-1">{r.name}</h3>
                  <p className="heading-5 mt-4 text-[#c9a227]">{r.price}</p>
                  <p className="body-6 text-[#d4d4d4] mt-2">{r.text}</p>
                  <ul className="mt-6 space-y-2 flex-1">{r.features.map((f) => <li key={f} className="body-6 flex gap-2"><Check size={16} className="text-[#c9a227] shrink-0 mt-1" />{f}</li>)}</ul>
                  <a href="#booking" className="button-md rounded-xl bg-[#c9a227] text-black text-center px-3 py-2 mt-8 active:scale-[0.98] motion-hover">{t('rooms.cta')}</a>
                </div>
              </article>
            ))}
          </div>
          <p className="caption-2 text-[#9b9b9b] text-center mt-6">{t('rooms.note')}</p>
        </section>
        <section id="amenities" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('amenities.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('amenities.sub')}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {amenities.map((a) => (
              <article key={a.title} className="rounded-2xl border border-[#313131] bg-[#1f1f1f] p-8">
                <SwimmingPool size={28} className="text-[#c9a227]" />
                <h3 className="title-1 mt-4">{a.title}</h3>
                <p className="body-6 text-[#d4d4d4] mt-2">{a.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="px-4 py-16 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('experiences.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('experiences.sub')}</p>
          <div className="grid sm:grid-cols-2 gap-4 mt-12">
            {experiences.map((e) => (
              <article key={e.title} className="rounded-2xl border border-[#313131] bg-[#1f1f1f] p-8">
                <h3 className="title-1">{e.title}</h3>
                <p className="body-6 text-[#d4d4d4] mt-2">{e.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="visit" className="px-4 py-16 max-w-4xl mx-auto text-center">
          <h2 className="heading-3">{t('location.title')}</h2>
          <p className="body-3 text-[#d4d4d4] mt-4 flex items-center justify-center gap-2"><MapPin size={20} className="text-[#c9a227]" /> {t('location.address')}</p>
          <p className="body-3 text-[#d4d4d4] mt-2">{t('location.sub')}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {galleryItems.map((g, i) => (
              <div key={g} className="relative rounded-2xl aspect-square overflow-hidden"><img src={GALLERY_IMAGES[i]} alt={g} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><span className="caption-4 absolute bottom-4 start-4 bg-[#131209]/90 rounded-lg px-3 py-2">{g}</span></div>
            ))}
          </div>
          <h3 className="heading-5 mt-12">{t('gallery.title')}</h3>
        </section>
        <section id="faq" className="px-4 py-16 md:py-24 max-w-3xl mx-auto">
          <h2 className="heading-3 text-center">{t('faq.title')}</h2>
          <div className="mt-12 space-y-4">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-[#313131] bg-[#1f1f1f]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="w-full flex justify-between items-center gap-4 text-start p-6">
                  <span className="title-3">{f.q}</span><span className="shrink-0">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="body-6 text-[#d4d4d4] px-6 pb-6">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
        <section id="booking" className="px-4 py-16 md:py-24 max-w-3xl mx-auto">
          <h2 className="heading-3 text-center">{t('booking.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('booking.sub')}</p>
          {sent ? <p role="status" className="rounded-2xl border border-[#c9a227] bg-[#1f1f1f] p-8 text-center mt-12 body-2">{t('booking.success')}</p> : (
            <form onSubmit={submit} noValidate className="mt-12 space-y-4">
              <div><label htmlFor="name" className="title-4 block mb-2">{t('booking.name')}</label>
                <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3" />
                {errors.name && <p className="caption-2 text-[#f5a3a3] mt-2">{errors.name}</p>}</div>
              <div><label htmlFor="email" className="title-4 block mb-2">{t('booking.email')}</label>
                <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3" />
                {errors.email && <p className="caption-2 text-[#f5a3a3] mt-2">{errors.email}</p>}</div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label htmlFor="checkin" className="title-4 block mb-2">{t('booking.checkin')}</label>
                  <input id="checkin" type="date" value={form.checkin} onChange={(e) => setForm({ ...form, checkin: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3" />
                  {errors.checkin && <p className="caption-2 text-[#f5a3a3] mt-2">{errors.checkin}</p>}</div>
                <div><label htmlFor="checkout" className="title-4 block mb-2">{t('booking.checkout')}</label>
                  <input id="checkout" type="date" value={form.checkout} onChange={(e) => setForm({ ...form, checkout: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3" />
                  {errors.checkout && <p className="caption-2 text-[#f5a3a3] mt-2">{errors.checkout}</p>}</div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label htmlFor="room" className="title-4 block mb-2">{t('booking.room')}</label>
                  <select id="room" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3">
                    <option value="">{t('booking.room')}</option>
                    {roomOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select></div>
                <div><label htmlFor="guests" className="title-4 block mb-2">{t('booking.guests')}</label>
                  <select id="guests" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3">
                    {['1', '2', '3', '4'].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select></div>
              </div>
              <button type="submit" className="button-md w-full rounded-xl bg-[#c9a227] text-black px-3 py-2 active:scale-[0.98] motion-hover">{t('booking.submit')}</button>
            </form>
          )}
        </section>
        <section className="px-4 py-16 md:py-24 text-center">
          <h2 className="heading-3 max-w-[680px] mx-auto">{t('final.title')}</h2>
          <a href="#booking" className="button-md inline-flex items-center gap-2 rounded-xl bg-[#c9a227] text-black px-3 py-2 mt-8 active:scale-[0.98] motion-hover">{t('final.cta')} <ArrowRight size={18} /></a>
        </section>
      </main>
      <footer className="border border-[#313131] rounded-2xl mx-4 mb-4 p-8">
        <p className="caption-2 text-[#9b9b9b]">{t('footer.note')}</p>
        <div className="flex gap-4 mt-4">
          <button onClick={() => setModal('privacy')} className="button-sm text-[#d4d4d4] underline">{t('footer.privacy')}</button>
          <button onClick={() => setModal('terms')} className="button-sm text-[#d4d4d4] underline">{t('footer.terms')}</button>
        </div>
      </footer>
      {modal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-[#1f1f1f] rounded-2xl p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center"><h3 className="title-1">{modal === 'privacy' ? t('footer.privacy') : t('footer.terms')}</h3><button onClick={() => setModal(null)} aria-label="Close"><X size={20} /></button></div>
            <p className="body-6 text-[#d4d4d4] mt-4">{modal === 'privacy' ? t('footer.privacyText') : t('footer.termsText')}</p>
          </div>
        </div>
      )}
      {!cookie && (
        <div className="fixed bottom-4 inset-x-4 z-40 max-w-2xl mx-auto rounded-2xl bg-[#1f1f1f] border border-[#313131] p-4 flex flex-wrap items-center gap-4 justify-between">
          <p className="body-6 flex-1 min-w-[200px]">{t('cookie.text')}</p>
          <div className="flex gap-2">
            <button onClick={() => { localStorage.setItem('040-cookie', 'accepted'); setCookie(true) }} className="button-sm rounded-lg bg-[#c9a227] text-black px-3 py-2">{t('cookie.accept')}</button>
            <button onClick={() => { localStorage.setItem('040-cookie', 'declined'); setCookie(true) }} className="button-sm rounded-lg border border-[#313131] px-3 py-2">{t('cookie.decline')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
