import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/lib/i18n/config";

// The legal pages stay in English in every language. The one line that tells
// readers that is the only part we translate, for Dutch, German, French, Korean, Japanese, Spanish and Brazilian Portuguese readers. Everyone else
// keeps the exact English copy.

const EN = "These pages are in English for now. Translations are coming soon.";
const NL = "Deze pagina's zijn voorlopig in het Engels. Vertalingen komen binnenkort.";
const DE = "Diese Seiten gibt es vorerst nur auf Englisch. Übersetzungen kommen bald.";

const FR = "Ces pages sont seulement en anglais pour le moment. Les traductions arrivent bientôt.";

const KO = "이 페이지는 아직 영어로만 볼 수 있어요. 번역은 곧 나와요.";

const JA = "これらのページは、今のところ英語版だけです。翻訳はもうすぐ公開します。";

const ES = "Estas páginas solo están en inglés por ahora. Las traducciones llegan pronto.";

const PT = "Por enquanto, estas páginas estão só em inglês. As traduções chegam em breve.";

export default async function LegalNotice() {
  const cookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  return (
    <p className="mb-6 text-[0.9rem] leading-[1.6] text-text-muted-2">
      {cookie === "nl" ? NL : cookie === "de" ? DE : cookie === "fr" ? FR : cookie === "ko" ? KO : cookie === "ja" ? JA : cookie === "es" ? ES : cookie === "pt-BR" ? PT : EN}
    </p>
  );
}
