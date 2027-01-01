#!/usr/bin/env python3
"""sitemap.xml, rss.xml, robots.txt va meta-teglarni yangilaydi.
Yangi sahifa qöşilsa: PAGES röyxatiga bir qator yozib, `python3 seo_yangilash.py` işga tuşiriladi."""
import html, re, subprocess, datetime as dt
from email.utils import format_datetime
from pathlib import Path

SITE = "https://umamatov.uz/"
ROOT = Path(__file__).resolve().parent
# fayl: (tavsif, RSSga kiradimi, rasm yoki None)
PAGES = {
 "index.html": ("Umrbek Mamatov taʼlim portali: olimpiada, attestatsiya, tahlil va rasmiy hujjatlar.", False, None),
 "1-chorak-yakunlari.html": ("Qöşköpir tumani maktablarida 1-çorak yakunlari: öquvçilar bilim darajasi tahlili.", True, None),
 "yangi-baholash.html": ("Yangi baholaş tizimi va 1-çorak onlayn ÇSB grafigi.", True, None),
 "dam-olish-2027.html": ("PF-286: 2027-yilda qöşimça dam oliş kunlari va köçirilgan dam kunlari — 5 va 6 kunlik iş haftasi uçun.", True, "assets/yangilik/dam-olish-2027.jpg"),
 "byudjet-2027.html": ("Taʼlim va ilm-fan vazirligiga ajratilgan mablağlar: darsliklar, boğçalar, tögaraklar, kompyuter sinflari va kontrakt yengilliklari.", True, "assets/yangilik/byudjet-2027.jpg"),
 "xorijiy-otm-rektorlar.html": ("Prezidentga taqdim etilgan takliflar: xorijiy filiallarga kompensatsiya, 1500 ta davlat granti, yangi adabiyotlar va rektorlar uçun KPI.", True, "assets/yangilik/xorijiy-otm-rektorlar.jpg"),
 "malaka-kurslari-masofaviy.html": ("2027-yil yanvarida rejalaştirilgan pedagoglar malaka oşiriş kurslari vaqtinça masofaviy şaklda ötkaziladi.", True, "assets/yangilik/malaka-kurslari-masofaviy.jpg"),
 "texnikumga-otish.html": ("10-sinf öquvçilari öqişini texnikumga köçiriş uçun 28-dekabrdan 17-yanvargaça ariza topşirişi mumkin.", True, "assets/yangilik/texnikumga-otish.jpg"),
 "2027-yil-nomi.html": ("Prezident Şavkat Mirziyoyev 2027-yilni «Sifatli taʼlim va ilğor ilm-fan yili» deb eʼlon qilişni taklif etdi.", True, "assets/yangilik/2027-yil-nomi.jpg"),
 "farmon-265.html": ("Prezidentning 2026-yil 10-dekabrdagi PF–265-son Farmoni: milliy sertifikat uçun 50 foiz ustama, «Etakçi öqituvçi» mukofoti, vauçer asosida malaka oşiriş va maktablarni baholaş.", True, "assets/yangilik/farmon-265.jpg"),
 "musiqa-ustama.html": ("Musiqa öqituvçilari uçun 20 foizgaça ustama: VMning 617-son qarori.", True, "assets/yangilik/musiqa-darsi.jpg"),
 "goliblar-geografiya.html": ("Xorazm viloyati hududiy bosqiçi, geografiya: Matkarimov Dostonbek 3-örin.", True, "assets/yangilik/geografiya-3-orin.jpg"),
 "goliblar-nemis-tili-11.html": ("Xorazm viloyati asosiy olimpiadasi hududiy bosqiçi: Qöşköpir tumani öquvçisi Ataxanova Mehribonu nemis tili fanidan (11-sinf) 3-örinni egalladi.", True, "assets/yangilik/nemis-tili-11-3-orin.jpg"),
 "ixtirochilik-goliblar.html": ("Qöşköpir tumani «Ixtiroçilikka qadam» tanlovi ğoliblari: 1-örin Agro robot (GrowerX), 2-örin Aqlli uy, 3-örin Robot-yordamçi. Viloyat bosqiçiga tavsiya etildi.", True, "assets/yangilik/ixtirochilik-goliblar.jpg"),
 "ixtirochilik-tanlov.html": ("4-dekabr kuni Qöşköpir tumani 4-sonli IDUMda «Ixtiroçilikka qadam» tanlovining tuman bosqiçi ötkazilmoqda: 17 ta loyiha, 5 ta yönaliş, 7 nafar hakam.", True, "assets/yangilik/ixtirochilik-2.jpg"),
 "goliblar-nemis-tili.html": ("Xorazm viloyati asosiy olimpiadasi hududiy bosqiçi: Qöşköpir tumani öquvçisi Farxodov Behruzbek nemis tili fanidan 3-örinni egalladi.", True, "assets/yangilik/nemis-tili-3-orin.jpg"),
 "hujjatlar.html": ("Taʼlimga oid qonun, farmon, qaror va buyruqlar.", True, None),
 "hududiy-natijalar.html": ("Asosiy fan olimpiadasi hududiy bosqiçi natijalari.", True, None),
 "hududiy-bosqich.html": ("Asosiy fan olimpiadasi hududiy bosqiçi reja-grafigi.", True, None),
 "kunlik-elon.html": ("Hududiy bosqiçning bugungi sinovlari va vaqti.", False, None),
 "tuman-natijalar.html": ("Asosiy fan olimpiadasi tuman bosqiçi natijalari.", True, None),
 "taqdirlash.html": ("Tuman olimpiadasi ğoliblarini taqdirlaş marosimi.", True, "taqdirlash/photos/m/m01.jpg"),
 "otm-ballari.html": ("2026-yil OTMlarga kiriş ballari.", True, None),
 "otm-qabul.html": ("OTMga qabul: 2025 va 2026-yil.", True, None),
 "otm-solishtirma.html": ("2025 va 2026-yil natijalari soliştirma tahlili.", True, None),
 "otm-past-natija.html": ("4 va 5-blok fanlaridan past natijalar tahlili.", False, None),
 "milliy-sertifikat.html": ("Milliy sertifikat OTMga kirişda neça ball berişi: kalkulyator va jadvallar.", True, None),
 "823qaror.html": ("823-qaror böyiça ustama hisoblagiç.", True, None),
 "taqsimot.html": ("Dars soatlarini taqsimlaş tartibi.", True, None),
 "haqimda.html": ("Umrbek Mamatov haqida maʼlumot.", False, None),
}
MARK = re.compile(r"\n[ \t]*<!-- seo:start -->.*?<!-- seo:end -->", re.S)
e = lambda s: html.escape(s, quote=True)
items, urls = [], []
for name, (desc, in_rss, image) in PAGES.items():
    path = ROOT / name
    src = path.read_bytes().decode("utf-8")
    clean = MARK.sub("", src)
    title = " ".join(html.unescape(re.search(r"<title>(.*?)</title>", clean, re.S).group(1)).split())
    url = SITE if name == "index.html" else SITE + name[:-5]
    tags = ['<meta name="robots" content="max-image-preview:large">',
            f'<link rel="canonical" href="{url}">',
            f'<link rel="alternate" type="application/rss+xml" title="umamatov.uz" href="{SITE}rss.xml">',
            '<meta property="og:type" content="website">',
            f'<meta property="og:title" content="{e(title)}">',
            f'<meta property="og:url" content="{url}">']
    own = re.search(r'<meta\s+name="description"\s+content="(.*?)"', clean, re.S)
    if own:
        desc = " ".join(html.unescape(own.group(1)).split())
    else:
        tags.append(f'<meta name="description" content="{e(desc)}">')
    tags.append(f'<meta property="og:description" content="{e(desc)}">')
    if name == "index.html":  # Google Search Console tasdiğı — öçirilmasin
        tags.append('<meta name="google-site-verification" content="pf844c7jOjvc0-GUkooYl9WW6c7IVfNazrTPE4DRZYc">')
    if image:
        tags.append(f'<meta property="og:image" content="{SITE}{image}">')
    m = re.search(r'<meta charset=[^>]*>', clean, re.I)
    block = "\n  <!-- seo:start -->\n  " + "\n  ".join(tags) + "\n  <!-- seo:end -->"
    new = clean[:m.end()] + block + clean[m.end():]
    if new != src:
        path.write_bytes(new.encode("utf-8"))
    # sana: faylning oxirgi commit sanasi
    iso = subprocess.run(["git", "-C", str(ROOT), "log", "-1", "--format=%cI", "--invert-grep", "--grep=^feat(seo)", "--", name],
                         capture_output=True, text=True).stdout.strip()
    when = dt.datetime.fromisoformat(iso.replace("Z", "+00:00")) if iso else dt.datetime.now(dt.timezone.utc)
    urls.append(f"  <url><loc>{url}</loc><lastmod>{when.date()}</lastmod></url>")
    if in_rss:
        items.append((when, f"  <item><title>{e(title)}</title><link>{url}</link><guid>{url}</guid>"
                            f"<pubDate>{format_datetime(when)}</pubDate><description>{e(desc)}</description></item>"))
head = '<?xml version="1.0" encoding="UTF-8"?>\n'
(ROOT / "sitemap.xml").write_text(head + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n", encoding="utf-8")
(ROOT / "rss.xml").write_text(head + f'<rss version="2.0"><channel>\n  <title>umamatov.uz — Taʼlim portali</title>\n  <link>{SITE}</link>\n  <description>Umrbek Mamatov taʼlim portali yangiliklari</description>\n  <language>uz</language>\n'
    + "\n".join(x for _, x in sorted(items, reverse=True)) + "\n</channel></rss>\n", encoding="utf-8")
(ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n", encoding="utf-8")
print(len(urls), "sahifa,", len(items), "RSS yozuvi")
