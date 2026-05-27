import { site } from '@/config/site';
import Reveal from '../ui/Reveal';
import { radiusClass, sectionBg } from '@/lib/style';
import { getButtonClass } from '@/lib/uiStyles';

export default function CTA(){return <section id="cta" className={`py-16 ${sectionBg('cta')}`}><div className="container"><Reveal from="bottom"><div className={`${radiusClass()} p-8 md:p-12 text-white grid md:grid-cols-[1fr_auto] gap-6 items-center`} style={{background:site.colors.primary}}><div><h2 className="text-3xl md:text-5xl font-black tracking-[-.04em]">Gotowy do konfiguracji pod konkretną firmę</h2><p className="mt-3 opacity-85">Zmieniasz dane, preset, strony, sekcje i grafiki — bez przepisywania całego template.</p></div><a className={getButtonClass({ tone: 'secondary', className: 'bg-white text-slate-900' })} href="/#contact">{site.contact.cta}</a></div></Reveal></div></section>}
