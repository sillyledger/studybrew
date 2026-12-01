# Fonts for share images

`DMSans-Bold.ttf` (weight 700) and `DMSans-Medium.ttf` (weight 500) are static
instances of the DM Sans variable font (optical size 40), cut to Latin
characters. They are read from disk by `lib/og.tsx`, so share images never
fetch fonts from Google.

The kerning table (GPOS) is removed on purpose: the image renderer (Satori)
applies DM Sans kerning next to spaces wrongly and leaves wide gaps between
some words.

DM Sans: Copyright 2014 The DM Sans Project Authors
(https://github.com/googlefonts/dm-fonts). Licensed under the SIL Open Font
License, Version 1.1 (https://openfontlicense.org).
