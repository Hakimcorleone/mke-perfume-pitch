"""Bina halaman polisi: shipping.html, refund.html, terms.html, privacy.html.
Jalankan dari folder mockup:  python3 tools/build_legal.py   (atau npm run build)
Bahasa: BM yang jelas (guna "anda" sebab ini dokumen rasmi). Privacy ada salinan English di bawah.
Bahagian [dalam kurungan] mesti disahkan oleh MKE sebelum launch."""
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

HEAD = """<!doctype html>
<html lang="ms">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<!--seo--><title>{title} · MKE Perfume</title><!--/seo-->
<meta name="theme-color" content="#fdfbf7">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script src="theme.js"></script>
<link rel="stylesheet" href="style.css">
</head>
<body class="bg-cream-50 font-sans font-light text-ink-soft antialiased">
<a href="#main" class="sr-only-focusable fixed left-4 top-4 z-[95] bg-ink text-cream-50 px-4 py-3 text-[11px] uppercase tracking-[.2em]">Terus ke kandungan</a>
<div id="header"></div>

<main id="main" class="max-w-3xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-24">
  <nav aria-label="Breadcrumb" class="text-[11px] uppercase tracking-[.18em] text-taupe"><a href="./">Utama</a> / <span class="text-ink">{title}</span></nav>
  <div class="mt-8 border border-ink bg-cream-100 px-5 py-4" role="note">
    <p class="text-[11px] uppercase tracking-[.22em] text-ink">Templat, perlu disemak sebelum launch</p>
    <p class="mt-1.5 text-sm text-taupe">Halaman ini draf awal untuk mockup. Bahagian dalam [kurungan] mesti disahkan oleh MKE, dan halaman ini patut disemak oleh [penyemak] sebelum kedai dibuka.</p>
  </div>
  <p class="eyebrow mt-12">{eyebrow}</p>
  <h1 class="mt-3 font-serif text-5xl md:text-6xl leading-none text-ink">{title}</h1>
  <p class="mt-4 text-sm text-taupe">Kemas kini terakhir: [tarikh]</p>
  {toc}
  <article class="legal">
{body}
  </article>
  <div class="mt-16 pt-8 border-t border-line flex flex-wrap gap-x-6 gap-y-3 text-[11px] uppercase tracking-[.2em]">
    {others}
  </div>
</main>

<div id="footer"></div>
<script src="data.js"></script>
<script src="app.js"></script>
</body>
</html>
"""

PAGES = [("shipping.html", "Penghantaran"), ("refund.html", "Pemulangan & refund"), ("terms.html", "Terma jualan"), ("privacy.html", "Polisi privasi")]

BIZ = """<p><span data-shop="brandFull"></span> diuruskan oleh <span data-biz="name"></span> (SSM <span data-biz="ssm"></span>), <span data-biz="address"></span>. Telefon <span data-biz="phone"></span>. E-mel <span data-biz="email"></span>.</p>"""

CONTACT = """<ul>
      <li>WhatsApp: <a data-wa="Hi MKE, saya ada soalan pasal pesanan saya.">hantar mesej</a></li>
      <li>E-mel: <span data-biz="email"></span></li>
      <li>Pos: <span data-biz="name"></span>, <span data-biz="address"></span></li>
    </ul>"""

PRIVACY_EN = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "privacy_en.html")).read()

PRIVACY = f"""
    <h2>1. Siapa kami</h2>
    {BIZ}
    <p>Notis ini menerangkan cara kami mengumpul dan menggunakan data peribadi anda, seperti yang dikehendaki oleh Akta Perlindungan Data Peribadi 2010 (PDPA), seperti yang dipinda pada 2024. Versi English ada <a href="#en">di bawah</a>. Jika kedua-dua versi berbeza, versi [Bahasa Malaysia] terpakai.</p>

    <h2>2. Data yang kami kumpul</h2>
    <ul>
      <li>Nama, nombor telefon, alamat e-mel dan alamat penghantaran anda.</li>
      <li>Butiran pesanan: produk, saiz, jumlah bayaran, kaedah bayaran dan nombor pesanan.</li>
      <li>Mesej yang anda hantar kepada kami melalui WhatsApp, e-mel atau media sosial.</li>
      <li>Alamat e-mel anda, hanya jika anda melanggan surat berita kami.</li>
    </ul>
    <p>Kami tidak melihat atau menyimpan nombor kad penuh atau kata laluan perbankan dalam talian anda. Ini diuruskan oleh rakan pembayaran kami.</p>
    <p>Laman kami menyimpan troli anda dalam pelayar anda sendiri (local storage) supaya ia masih ada bila anda tukar halaman. [Senaraikan cookie analitik atau iklan di sini, atau tulis "Kami tidak menggunakan cookie penjejakan."]</p>

    <h2>3. Tujuan kami menggunakannya</h2>
    <ul>
      <li>Untuk memproses, menghantar dan menguruskan pesanan anda.</li>
      <li>Untuk menghantar resit dan maklumat penghantaran melalui e-mel atau WhatsApp.</li>
      <li>Untuk menjawab soalan, permintaan pemulangan dan aduan anda.</li>
      <li>Untuk menyimpan rekod yang dikehendaki undang-undang, seperti rekod cukai.</li>
      <li>Untuk menghantar berita dan tawaran, hanya jika anda bersetuju. Anda boleh berhenti pada bila-bila masa.</li>
    </ul>
    <p>Nama, nombor telefon dan alamat anda diperlukan untuk menghantar pesanan. Tanpa maklumat ini, kami tidak dapat melengkapkan pesanan. Melanggan surat berita adalah pilihan.</p>

    <h2>4. Dengan siapa kami berkongsi</h2>
    <p>Kami hanya berkongsi apa yang diperlukan oleh setiap pihak untuk menjalankan tugasnya:</p>
    <ul>
      <li>Gerbang pembayaran: [Billplz], untuk menerima bayaran anda.</li>
      <li>Kurier: [nama kurier], untuk menghantar bungkusan anda.</li>
      <li>Mesej dan e-mel: [WhatsApp Business, penyedia e-mel], untuk menghantar maklumat pesanan.</li>
      <li>Hos laman web: [penyedia hos], untuk menjalankan kedai.</li>
      <li>Pihak berkuasa, jika dikehendaki undang-undang.</li>
    </ul>
    <p>Kami tidak menjual data peribadi anda. Sesetengah pihak ini mungkin menyimpan data di pelayan luar Malaysia. Kami hanya menggunakan pihak yang melindungi data peribadi pada tahap yang setara dengan PDPA.</p>

    <h2>5. Tempoh simpanan</h2>
    <p>Rekod pesanan disimpan selama [7] tahun untuk tujuan cukai dan perakaunan. Data surat berita disimpan sehingga anda berhenti melanggan. Mesej sembang disimpan selama [12] bulan. Selepas itu, data dipadam atau dijadikan tanpa nama.</p>

    <h2>6. Keselamatan</h2>
    <p>Hanya kakitangan yang perlu sahaja boleh melihat data anda. Laman kami menggunakan HTTPS. Jika berlaku pelanggaran data yang boleh memudaratkan anda, kami akan memaklumkan Pesuruhjaya Perlindungan Data Peribadi dan, jika dikehendaki, memaklumkan anda, seperti yang dikehendaki oleh pindaan 2024.</p>

    <h2>7. Hak anda</h2>
    <ul>
      <li>Akses: meminta salinan data peribadi anda yang kami simpan.</li>
      <li>Pembetulan: meminta kami membetulkan data yang salah atau lapuk.</li>
      <li>Pemadaman: meminta kami memadam data anda, lihat <a href="#padam">Padam data saya</a>.</li>
      <li>Tarik balik persetujuan dan hentikan pemasaran: guna pautan berhenti langgan dalam setiap e-mel, atau beritahu kami.</li>
      <li>Mudah alih data: meminta data anda dalam format biasa, jika dibenarkan undang-undang.</li>
    </ul>
    <p>Kami akan membalas dalam masa [21] hari. Kami mungkin meminta anda mengesahkan identiti terlebih dahulu. Jika tidak berpuas hati dengan jawapan kami, anda boleh membuat aduan kepada Pesuruhjaya Perlindungan Data Peribadi (Jabatan Perlindungan Data Peribadi).</p>

    <h2 id="padam">8. Padam data saya</h2>
    <p>Anda boleh meminta kami memadam data peribadi anda pada bila-bila masa.</p>
    <ul>
      <li>WhatsApp: <a data-wa="Hi MKE, sila padam data peribadi saya. Nama dan nombor telefon saya:">hantar permintaan padam</a></li>
      <li>E-mel: <span data-biz="email"></span> dengan subjek "Padam data saya".</li>
    </ul>
    <p>Nyatakan nama anda dan nombor telefon atau e-mel yang digunakan semasa membuat pesanan. Kami akan memadam data dalam masa [21] hari dan mengesahkan bila selesai. Sesetengah rekod pesanan mungkin perlu disimpan selama [7] tahun kerana dikehendaki undang-undang. Kami akan memaklumkan apa yang disimpan dan sebabnya.</p>

    <h2>9. Hubungi kami</h2>
    <p>Untuk sebarang soalan tentang data peribadi anda, hubungi pegawai perlindungan data kami, [nama]:</p>
    {CONTACT}

    <hr class="mt-16 border-line">

    <div id="en" lang="en">
    <p class="eyebrow mt-12">English</p>
    <h2 class="!mt-3">Privacy notice</h2>
{PRIVACY_EN}
    </div>
"""

TERMS = f"""
    <h2>1. Tentang kami</h2>
    {BIZ}
    <p>Terma ini terpakai apabila anda membeli dari laman web ini. Dengan membuat pesanan, anda bersetuju dengan terma ini. Sila baca juga polisi <a href="refund.html">Pemulangan &amp; refund</a> dan <a href="privacy.html">Polisi privasi</a> kami.</p>

    <h2>2. Produk</h2>
    <p>Setiap produk dipaparkan dengan nama, jenis, saiz dan nota bau utama. Warna di skrin dan gambar botol mungkin sedikit berbeza dari produk sebenar. Perfume boleh menyebabkan reaksi kulit pada sesetengah orang. Sila cuba pada bahagian kulit yang kecil dahulu dan berhenti menggunakannya jika terasa gatal atau pedih.</p>

    <h2>3. Harga</h2>
    <p>Semua harga dalam Ringgit Malaysia (RM). Sebelum anda membayar, halaman checkout menunjukkan harga penuh: barang, kos pos dan jumlah keseluruhan. [Harga termasuk / tidak termasuk SST.] [Harga biasa yang dipotong pada laman ini ialah harga jualan sebenar sebelum promosi.] Kami boleh menukar harga pada bila-bila masa, tetapi harga yang anda lihat semasa membayar ialah harga yang anda bayar.</p>

    <h2>4. Pesanan anda</h2>
    <p>Pesanan anda disahkan apabila bayaran berjaya dan anda menerima nombor pesanan. Kami menghantar resit melalui e-mel dan WhatsApp. Jika sesuatu barang kehabisan stok selepas anda membayar, kami akan memaklumkan anda dan memulangkan wang penuh untuk barang itu dalam masa [7] hari bekerja.</p>

    <h2>5. Bayaran</h2>
    <p>Kami menerima FPX, DuitNow QR, Touch 'n Go eWallet, GrabPay dan kad Visa / Mastercard. Bayaran diproses oleh rakan pembayaran kami, [Billplz]. Kami tidak menyimpan butiran kad atau log masuk bank anda.</p>

    <h2>6. Penghantaran</h2>
    <p>Kami menghantar ke seluruh Malaysia. Kos dan tempoh penghantaran ada di halaman <a href="shipping.html">Penghantaran</a> dan semasa checkout. Tanggungan ke atas bungkusan berpindah kepada anda apabila ia sampai ke alamat anda.</p>

    <h2>7. Membatalkan pesanan</h2>
    <p>Anda boleh membatalkan pesanan sebelum kami menghantarnya dengan menghubungi kami. [Pesanan boleh dibatalkan sehingga [masa] pada hari pesanan dibuat.] Selepas dihantar, polisi <a href="refund.html">Pemulangan &amp; refund</a> terpakai.</p>

    <h2>8. Pemulangan dan barang rosak</h2>
    <p>Lihat polisi <a href="refund.html">Pemulangan &amp; refund</a> kami. Tiada apa-apa dalam terma ini yang menghapuskan hak anda di bawah Akta Perlindungan Pengguna 1999.</p>

    <h2>9. Tanggungjawab kami</h2>
    <p>Kami bertanggungjawab menghantar produk yang anda pesan seperti yang diterangkan. Kami tidak bertanggungjawab atas kelewatan akibat perkara di luar kawalan kami, seperti banjir atau gangguan kurier, tetapi kami akan sentiasa memaklumkan dan membantu anda.</p>

    <h2>10. Perubahan terma</h2>
    <p>Kami boleh mengemas kini terma ini. Versi di halaman ini semasa anda membuat pesanan terpakai untuk pesanan tersebut.</p>

    <h2>11. Undang-undang</h2>
    <p>Terma ini tertakluk kepada undang-undang Malaysia.</p>

    <h2>12. Hubungi kami</h2>
    {CONTACT}
"""

REFUND = f"""
    <p>Kami nak anda suka bau pilihan anda. Kalau ada yang tak kena, begini cara pemulangan dan refund berfungsi. Bahagian dalam [kurungan] perlu disahkan oleh MKE.</p>

    <h2>1. Barang salah, rosak atau bocor</h2>
    <p>Beritahu kami dalam masa [48 jam] selepas barang sampai, dengan gambar atau video pendek semasa buka bungkusan. Kami akan menghantar barang ganti atau memulangkan wang penuh, ikut pilihan anda. [MKE menanggung] kos pos pemulangan.</p>

    <h2>2. Tukar fikiran</h2>
    <p>Anda boleh memulangkan botol saiz penuh dalam masa <span data-shop="returnDays"></span> hari selepas barang sampai jika:</p>
    <ul>
      <li>[Belum dibuka, seal dan plastik pembalut masih ada]</li>
      <li>[Dalam kotak asal, bersama barang hadiah jika ada]</li>
      <li>[Belum dipakai atau disembur]</li>
    </ul>
    <p>[Pelanggan menanggung] kos pos untuk pemulangan tukar fikiran.</p>

    <h2>3. Barang yang tidak boleh dipulangkan</h2>
    <ul>
      <li>[Botol yang sudah dibuka atau dipakai, atas sebab kebersihan]</li>
      <li>[Tester set dan botol sampel]</li>
      <li>[Barang jualan last stock]</li>
    </ul>
    <p>Ini tidak terpakai untuk barang rosak. Barang rosak dilindungi di bawah seksyen 1 dan Akta Perlindungan Pengguna 1999.</p>

    <h2>4. Cara memulangkan</h2>
    <ul>
      <li>Hantar mesej melalui <a data-wa="Hi MKE, saya nak pulangkan barang. Nombor pesanan saya:">WhatsApp</a> atau e-mel ke <span data-biz="email"></span> dengan nombor pesanan dan sebabnya.</li>
      <li>Kami akan membalas dalam [2] hari bekerja dengan alamat dan langkah pemulangan.</li>
      <li>Bungkus barang dengan selamat. Simpan nombor tracking.</li>
    </ul>

    <h2>5. Refund anda</h2>
    <p>Selepas kami menerima dan memeriksa barang, wang akan dipulangkan ke kaedah bayaran asal anda dalam masa [14] hari. Kos pos [hanya dipulangkan untuk barang salah atau rosak]. Refund bank dan e-wallet mungkin mengambil beberapa hari bekerja lagi untuk masuk ke akaun anda.</p>

    <h2>6. Hubungi kami</h2>
    {CONTACT}
"""

SHIPPING = f"""
    <h2>1. Kawasan penghantaran</h2>
    <p>Kami menghantar ke seluruh Malaysia, termasuk Sabah, Sarawak dan Labuan. [Buat masa ini kami belum menghantar ke luar Malaysia.]</p>

    <h2>2. Kos pos</h2>
    <ul>
      <li>Semenanjung Malaysia: RM [SHIPPING]</li>
      <li>Sabah, Sarawak &amp; Labuan: RM [SHIPPING]</li>
      <li>Pos percuma untuk pesanan melebihi RM [XX] di Semenanjung.</li>
    </ul>
    <p>Kos pos ditunjukkan semasa checkout, sebelum anda membayar.</p>

    <h2>3. Tempoh penghantaran</h2>
    <p>Pesanan yang dibayar sebelum [masa] pada hari bekerja akan dibungkus pada hari yang sama. Penghantaran mengambil masa <span data-shop="deliveryDays"></span> selepas dibungkus. Sabah dan Sarawak mungkin mengambil [X] hari lagi. Cuti umum dan kelewatan kurier boleh menambah masa.</p>

    <h2>4. Kurier dan tracking</h2>
    <p>Kami menggunakan [nama kurier]. Apabila pesanan dihantar, kami akan menghantar nombor tracking melalui WhatsApp dan e-mel.</p>

    <h2>5. Penghantaran gagal</h2>
    <p>Sila semak alamat anda semasa checkout. Jika bungkusan dipulangkan kepada kami kerana alamat salah atau tiada orang untuk menerimanya, kami akan menghubungi anda. [Kos penghantaran kali kedua mungkin dikenakan.]</p>

    <h2>6. Bungkusan rosak</h2>
    <p>Jika bungkusan sampai dalam keadaan rosak atau bocor, ambil gambar dan beritahu kami dalam masa [48 jam]. Lihat polisi <a href="refund.html">Pemulangan &amp; refund</a> kami.</p>

    <h2>7. Hubungi kami</h2>
    {CONTACT}
"""

DATA = {
    "privacy.html": ("Polisi privasi", "Data anda", PRIVACY, True),
    "terms.html": ("Terma jualan", "Undang-undang", TERMS, False),
    "refund.html": ("Pemulangan & refund", "Bantuan", REFUND, False),
    "shipping.html": ("Penghantaran", "Bantuan", SHIPPING, False),
}

for fn, (title, eb, body, toc) in DATA.items():
    t = title.replace("&", "&amp;")
    tocs = ('<p class="mt-6 text-sm"><a class="underline underline-offset-4 text-ink" href="#padam">Padam data saya</a>'
            ' <span class="text-taupe mx-2">·</span> <a class="underline underline-offset-4 text-ink" href="#en" lang="en">Read in English</a></p>') if toc else ""
    others = "\n    ".join(f'<a class="text-taupe hover:text-ink underline-offset-4" href="{f}">{n.replace("&", "&amp;")}</a>' for f, n in PAGES if f != fn)
    html = HEAD.format(title=t, eyebrow=eb, toc=tocs, body=body.rstrip(), others=others)
    open(os.path.join(OUT, fn), "w").write(html)
    print("wrote", fn)
