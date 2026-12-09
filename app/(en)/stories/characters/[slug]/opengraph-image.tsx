import { getCharacter } from "@/lib/characters";
import { ogImage, publicImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

// Share image for a character page: name, role and avatar.
export const alt = "A Study Brew character";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const character = getCharacter(slug);
  if (!character) return ogImage({ headline: "Meet the characters." });
  const art = character.hasAvatar ? await publicImage(`characters/${character.slug}.svg`) : null;
  return ogImage({ headline: character.name, kicker: character.role, art });
}
