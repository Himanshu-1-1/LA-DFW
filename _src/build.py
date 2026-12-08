#!/usr/bin/env python3
"""Assemble static pages from shared partials + per-page body files.
Authoring convenience only; it outputs plain static HTML shipped in the zip."""
import os

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(SRC, "..", "lohana-site"))

def read(p):
    with open(p, encoding="utf-8") as f: return f.read()

head = read(os.path.join(SRC, "partials", "head.html"))
header = read(os.path.join(SRC, "partials", "header.html"))
footer = read(os.path.join(SRC, "partials", "footer.html"))

DESC_DEFAULT = ("Founded in 2022, the Lohana Association of Dallas-Fort Worth (LA-DFW) unites and empowers the "
                "Lohana community through cultural events, youth programs, business networking and community service.")

# slug: (title, description)
PAGES = {
  "index":              ("Lohana Association of Dallas-Fort Worth (LA-DFW)", DESC_DEFAULT),
  "about-us":           ("About Us | LA-DFW", "History, heritage and mission of the Lohana Association of Dallas-Fort Worth (LA-DFW)."),
  "become-a-member":    ("Become a Member | LA-DFW", "Join the Lohana Association of Dallas-Fort Worth. 2026 membership enrollment for Lohana families in the DFW metroplex."),
  "upcoming-events":    ("Upcoming Events | LA-DFW", "Upcoming LA-DFW events. Celebrate, connect and come together. RSVP today."),
  "smart-money-talks":  ("Smart Money Talks | LA-DFW", "A free quarterly financial education series from the Lohana Association of Dallas-Fort Worth."),
  "events-2025":        ("Events 2025 | LA-DFW", "LA-DFW events from 2025, including the annual summer picnic at Frisco Commons Park."),
  "events-2024":        ("Events 2024 | LA-DFW", "LA-DFW events from 2024: Jalaram Jayanti & Diwali Sneh Milan, a free yoga session and Garba."),
  "events-2023":        ("Events 2023 | LA-DFW", "LA-DFW events from 2023: two picnics and two Garba nights."),
  "events-2022":        ("Events 2022 | LA-DFW", "LA-DFW events from our founding year, 2022."),
  "summer-picnic-2023": ("Summer Annual Picnic 2023 | LA-DFW", "Photos and details from the LA-DFW 2023 summer annual picnic."),
  "garba-1":            ("1st Garba 2023 | LA-DFW", "Our first Garba night of 2023."),
  "garba-2":            ("2nd Garba 2023 (Sharad Punam) | LA-DFW", "Details, prizes and photos from the LA-DFW 2nd Garba 2023, Sharad Punam."),
  "sponsors":           ("Sponsors | LA-DFW", "The businesses and professionals who support the Lohana Association of Dallas-Fort Worth."),
  "leadership":         ("Leadership | LA-DFW", "Meet the committee and volunteers leading the Lohana Association of Dallas-Fort Worth."),
  "sponsorship":        ("Become a Sponsor | LA-DFW", "Support LA-DFW. All contributions are tax deductible under section 501(c)(3)."),
}

def esc(s): return s.replace("&", "&amp;").replace('"', "&quot;")

count = 0
for slug, (title, desc) in PAGES.items():
    body = read(os.path.join(SRC, "body", slug + ".html"))
    h = head.replace("{{TITLE}}", esc(title)).replace("{{DESC}}", esc(desc))
    html = h + "\n" + header + "\n" + body + "\n" + footer
    with open(os.path.join(OUT, slug + ".html"), "w", encoding="utf-8") as f:
        f.write(html)
    count += 1

print(f"Built {count} pages into {OUT}")
