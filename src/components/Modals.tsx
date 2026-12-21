import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Mail, X } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SERVICES,
  STUDIO_PRINCIPLES,
  type ProjectItem,
} from '../data/studioData';
import {
  BG_PRINCIPLES,
  BG_SERVICES,
  localizeProject,
  UI_COPY,
  useLang,
} from '../i18n/translations';
import {
  validateContactForm,
  type ContactFormValues,
} from '../utils/studioLogic';

/* -------------------- CONTACT MODAL ("LET'S TALK") -------------------- */
interface ContactModalProps {
  open: boolean;
  preselectedService?: string;
  onClose: () => void;
}

export function ContactModal({
  open,
  preselectedService,
  onClose,
}: ContactModalProps) {
  const { lang } = useLang();
  const t = UI_COPY[lang].modals;
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    company: '',
    service: preselectedService || SERVICES[0].title,
    budget: BUDGET_OPTIONS[1],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const code = `LDR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setValues({
      name: '',
      email: '',
      company: '',
      service: preselectedService || SERVICES[0].title,
      budget: BUDGET_OPTIONS[1],
      message: '',
    });
    setErrors({});
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171717]/80"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[22px] sm:rounded-[28px] border-2 border-[#171717] bg-[#F7F2E8] p-5 sm:p-8 shadow-[6px_6px_0px_#171717] sm:shadow-[10px_10px_0px_#171717]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-display text-4xl sm:text-5xl font-black italic uppercase leading-[0.88] text-[#171717]"
                >
                  {t.contactH1}
                  <span className="text-[#334DFF]">{t.contactH2}</span>
                </h2>
                <p className="mt-2 text-sm font-medium text-[#171717]/75">
                  {t.contactSub}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact form"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#171717] bg-white text-[#171717] hover:bg-[#CBFF38] transition-colors"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {submittedRef ? (
              <div className="mt-8 rounded-[22px] border-2 border-[#171717] bg-[#CBFF38] p-6 sm:p-7 text-[#171717]">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.4] shrink-0" />
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.12em]">
                      {t.briefReceived} / {submittedRef}
                    </p>
                    <h3 className="font-display text-3xl font-black italic uppercase leading-none mt-1">
                      {t.loudAndClear} {values.name.toUpperCase()}.
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium leading-relaxed">
                  {t.receivedBody1}{' '}
                  <strong className="font-extrabold">{values.service}</strong> ({values.budget}) {t.receivedBody2}{' '}
                  <strong className="font-extrabold">{values.email}</strong> {t.receivedBody3}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-[#171717] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white hover:bg-[#334DFF] transition-colors"
                  >
                    {t.backToStudio}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border-2 border-[#171717] bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] hover:bg-[#F7F2E8] transition-colors"
                  >
                    {t.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <span className="block text-xs font-extrabold uppercase tracking-[0.1em] text-[#171717] mb-2">
                    {t.whatMaking}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((svc) => {
                      const selected = values.service === svc.title;
                      const label = lang === 'bg' ? BG_SERVICES[svc.id]?.title ?? svc.title : svc.title;
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => {
                            setValues((prev) => ({ ...prev, service: svc.title }));
                            setErrors((prev) => ({ ...prev, service: undefined }));
                          }}
                          style={{
                            backgroundColor: selected ? svc.bgColor : '#FFFFFF',
                          }}
                          className={`rounded-full border-2 border-[#171717] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.06em] text-[#171717] transition-all ${
                            selected ? 'shadow-[3px_3px_0_#171717] -translate-y-0.5' : 'hover:bg-[#171717]/5'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  {errors.service && (
                    <p role="alert" className="mt-1.5 text-xs font-bold text-[#D91656]">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-extrabold uppercase tracking-[0.1em] text-[#171717] mb-1.5"
                    >
                      {t.yourName}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={t.namePlaceholder}
                      className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-sm font-medium text-[#171717] placeholder:text-[#171717]/40 focus:outline-none focus:ring-2 focus:ring-[#334DFF] ${
                        errors.name ? 'border-[#D91656]' : 'border-[#171717]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs font-bold text-[#D91656]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-extrabold uppercase tracking-[0.1em] text-[#171717] mb-1.5"
                    >
                      {t.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={t.emailPlaceholder}
                      className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-sm font-medium text-[#171717] placeholder:text-[#171717]/40 focus:outline-none focus:ring-2 focus:ring-[#334DFF] ${
                        errors.email ? 'border-[#D91656]' : 'border-[#171717]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-bold text-[#D91656]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-extrabold uppercase tracking-[0.1em] text-[#171717] mb-1.5"
                    >
                      {t.company}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={values.company}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder={t.optional}
                      className="w-full rounded-xl border-2 border-[#171717] bg-white px-4 py-3 text-sm font-medium text-[#171717] placeholder:text-[#171717]/40 focus:outline-none focus:ring-2 focus:ring-[#334DFF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-extrabold uppercase tracking-[0.1em] text-[#171717] mb-1.5"
                    >
                      {t.budget}
                    </label>
                    <select
                      id="contact-budget"
                      value={values.budget}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, budget: e.target.value }))
                      }
                      className="w-full rounded-xl border-2 border-[#171717] bg-white px-4 py-3 text-sm font-bold text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#334DFF]"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-extrabold uppercase tracking-[0.1em] text-[#171717] mb-1.5"
                  >
                    {t.brief}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={t.briefPlaceholder}
                    className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-sm font-medium text-[#171717] placeholder:text-[#171717]/40 focus:outline-none focus:ring-2 focus:ring-[#334DFF] ${
                      errors.message ? 'border-[#D91656]' : 'border-[#171717]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs font-bold text-[#D91656]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <a
                    href="mailto:hello@louder.studio"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#171717]/80 hover:text-[#334DFF] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{t.orEmail}</span>
                  </a>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#171717] bg-[#CBFF38] px-7 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] text-[#171717] shadow-[4px_4px_0_#171717] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#171717] active:scale-95"
                  >
                    <span>{t.sendBrief}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------- PROJECT CASE STUDY MODAL -------------------- */
interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (serviceLabel: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onStartSimilar,
}: ProjectModalProps) {
  const { lang } = useLang();
  const t = UI_COPY[lang].modals;
  const dossierT = UI_COPY[lang].dossier;
  const localized = project ? localizeProject(project, lang) : null;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const mapCategoryToService = (category: ProjectItem['category']) => {
    if (category === 'Brand Identity') return 'VISUAL IDENTITIES';
    if (category === 'Digital Experience') return 'DIGITAL EXPERIENCES';
    return 'CULTURE & CAMPAIGNS';
  };

  return (
    <AnimatePresence>
      {localized && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171717]/80"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border-2 border-[#171717] bg-[#F7F2E8] shadow-[10px_10px_0px_#171717]"
          >
            <div
              className="relative h-56 sm:h-72 w-full overflow-hidden border-b-2 border-[#171717]"
              style={{ backgroundColor: localized.accentBg }}
            >
              {localized.image && (
                <img
                  src={localized.image}
                  alt={localized.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/25 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#171717] bg-white text-[#171717] hover:bg-[#CBFF38] transition-colors"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>

              <div className="absolute bottom-5 left-6 right-6">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#CBFF38]">
                  {dossierT.categories[localized.category]} / {localized.client} / {localized.year}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-5xl sm:text-6xl font-black italic uppercase leading-[0.86] text-white"
                >
                  {localized.title}
                  {localized.trademark && (
                    <sup className="ml-0.5 text-xl not-italic font-sans font-bold align-super">®</sup>
                  )}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {localized.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border-2 border-[#171717] bg-white p-4"
                  >
                    <p className="font-display text-3xl font-black italic leading-none text-[#334DFF] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#171717]/80">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#171717]/60">
                    {t.challenge}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]">
                    {localized.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#171717]/60">
                    {t.solution}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]">
                    {localized.solution}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#171717]/15 pt-5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#171717]/60">
                  {t.deliverables}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#171717]">
                  {localized.deliverables.join(', ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] underline underline-offset-4 hover:text-[#334DFF]"
                >
                  {lang === 'bg' ? 'ОБРАТНО КЪМ ПРОЕКТИТЕ' : 'BACK TO WORK'}
                </button>
                <button
                  type="button"
                  onClick={() => onStartSimilar(mapCategoryToService(localized.category))}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#171717] bg-[#CBFF38] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] shadow-[4px_4px_0_#171717] hover:bg-[#d8ff66] transition-all"
                >
                  <span>{t.startSimilar}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------- MANIFESTO / HOW WE THINK MODAL -------------------- */
interface ManifestoModalProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export function ManifestoModal({
  open,
  onClose,
  onOpenContact,
}: ManifestoModalProps) {
  const { lang } = useLang();
  const t = UI_COPY[lang].modals;
  const principles = lang === 'bg' ? BG_PRINCIPLES : STUDIO_PRINCIPLES;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manifesto-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171717]/80"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border-2 border-[#171717] bg-[#F7F2E8] p-6 sm:p-8 shadow-[10px_10px_0px_#171717]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#334DFF]">
                  {t.manifestoTag}
                </p>
                <h2
                  id="manifesto-modal-title"
                  className="mt-1 font-display text-4xl sm:text-5xl font-black italic uppercase leading-[0.88] text-[#171717]"
                >
                  {t.manifestoTitle1}
                  <span className="text-[#FF4FA3]">{t.manifestoTitle2}</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close studio manifesto"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#171717] bg-white text-[#171717] hover:bg-[#CBFF38] transition-colors"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#171717]/80">
              {t.manifestoIntro}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {principles.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border-2 border-[#171717] bg-white p-5"
                >
                  <span
                    style={{ backgroundColor: item.accent }}
                    className="inline-block rounded-md border border-[#171717] px-2 py-0.5 font-mono text-xs font-bold text-[#171717]"
                  >
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-black uppercase leading-none text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#171717]/15 pt-5">
              <p className="text-xs font-semibold text-[#171717]/75">
                {lang === 'bg' ? 'Готов ли си да усилиш звука докрай?' : 'Ready to turn the volume all the way up?'}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.08em] text-[#CBFF38] hover:bg-[#334DFF] hover:text-white transition-colors"
              >
                <span>{t.manifestoCta}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
