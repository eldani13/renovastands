import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { AppLocale } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { PageHero } from '@/components/shared/page-hero';
import { ContactForm } from '@/components/sections/contact/contact-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.contact' });
  return buildPageMetadata({
    locale,
    path: '/contacto',
    title: t('title'),
    description: t('description'),
    ogImage: '/images/hero/contact.webp',
  });
}

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'contact' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const eventTypes = t.raw('form_section.eventTypes') as string[];
  const boothSizes = t.raw('form_section.boothSizes') as string[];
  const faqs = t.raw('faq_section.faqs') as {
    question: string;
    answer: string;
  }[];

  const whatsappHref = buildWhatsAppUrl(tCommon('whatsapp_greeting'));

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        imageSrc="/images/hero/contact.webp"
        imageAlt={t('title')}
        objectPosition="object-[50%_30%]"
      />

      {/* Form & Sidebar */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ContactForm eventTypes={eventTypes} boothSizes={boothSizes} />
            </div>

            <div className="space-y-6">
              <Card className="border-neutral-200 shadow-sm">
                <CardHeader>
                  <CardTitle>{t('info_section.title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600" />
                    <div>
                      <p className="font-semibold text-neutral-950">
                        {t('info_section.phone_label')}
                      </p>
                      {siteConfig.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={`tel:${phone.raw}`}
                          className="block text-neutral-600 hover:text-yellow-600"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600" />
                    <div>
                      <p className="font-semibold text-neutral-950">
                        {t('info_section.email_label')}
                      </p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-neutral-600 hover:text-yellow-600"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600" />
                    <div>
                      <p className="font-semibold text-neutral-950">
                        {t('info_section.address_label')}
                      </p>
                      <p className="text-neutral-600">
                        {siteConfig.address.full}
                      </p>
                      <p className="text-neutral-600">
                        {siteConfig.address.metro}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600" />
                    <div>
                      <p className="font-semibold text-neutral-950">
                        {t('info_section.hours_label')}
                      </p>
                      <p className="text-neutral-600">
                        {siteConfig.hours[locale]}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-neutral-200 shadow-sm">
                <CardHeader>
                  <CardTitle>{t('help_section.title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-neutral-600">
                    {t('help_section.description')}
                  </p>
                  <Button variant="outline" className="w-full" asChild>
                    <a href={`tel:${siteConfig.phones[0].raw}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      {t('help_section.call_now')}
                    </a>
                  </Button>
                  <Button
                    variant="accent"
                    className="w-full bg-yellow-500 font-semibold text-neutral-950 hover:bg-yellow-400"
                    asChild
                  >
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      {t('help_section.whatsapp')}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-neutral-950">
              {t('map_section.title')}
            </h2>
            <p className="mt-2 text-neutral-600">
              {t('map_section.description')}
            </p>
          </div>
          <div className="h-96 w-full overflow-hidden rounded-2xl border border-neutral-200 shadow-md">
            <iframe
              title={t('map_section.title')}
              src={siteConfig.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-neutral-950">
            {t('faq_section.title')}
          </h2>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`contact-faq-${index}`}
                className="rounded-xl border border-neutral-200 bg-white px-5 shadow-sm"
              >
                <AccordionTrigger className="py-4 text-left text-base font-semibold text-neutral-950 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
