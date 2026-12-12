
<script lang="ts">
  import { onMount } from 'svelte';

  let menu = $state([
    { id: 1, nama: 'Kopi Susu', harga: 18000 },
    { id: 2, nama: 'Cappuccino', harga: 22000 },
    { id: 3, nama: 'Roti Bakar', harga: 15000 }
  ]);

  onMount(async () => {
    try {
      const response = await fetch('http://localhost:4000/api/menu');
      if (response.ok) menu = await response.json();
    } catch (error) {
      console.log('Gagal mengambil data API');
    }
  });

  const rupiah = (angka: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(angka);
</script>

<svelte:head>
  <title>Kafe Kita - Menu</title>
</svelte:head>

<header>
  <h1>☕ KAFE KITA</h1>
  <nav>
    <a href="/">Beranda</a>
    <a href="#menu">Menu</a>
    <a href="#kontak">Kontak</a>
  </nav>
</header>

<section class="hero">
  <p>SELAMAT DATANG DI</p>
  <h2>Tempat Cerita Dimulai dari Secangkir Kopi</h2>
  <p>Nikmati kopi dan makanan favoritmu bersama kami.</p>
  <a class="tombol" href="#menu">Lihat Menu</a>
</section>

<section id="menu">
  <h2>Menu Favorit Kami</h2>
  <p>Pilihan menu terbaik untuk menemani harimu.</p>

  <div class="daftar">
    {#each menu as item}
      <article>
        <div class="gambar">☕</div>
        <h3>{item.nama}</h3>
        <p>{rupiah(item.harga)}</p>
      </article>
    {/each}
  </div>
</section>

<footer id="kontak">
  <h2>KAFE KITA</h2>
  <p>Terima kasih telah berkunjung.</p>
  <p>© 2026 Kafe Kita</p>
</footer>

<style>
  :global(*) { box-sizing: border-box; }
  :global(body) {
    margin: 0;
    font-family: Arial, sans-serif;
    color: #35251d;
    background: #fffaf4;
  }
  header {
    background: #3b2418;
    color: white;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  header h1 { margin: 0; }
  nav a {
    color: white;
    text-decoration: none;
    margin-left: 22px;
  }
  .hero {
    text-align: center;
    padding: 90px 20px;
    background: #ead8c4;
  }
  .hero h2 {
    font-size: 38px;
    max-width: 650px;
    margin: 15px auto;
  }
  .tombol {
    display: inline-block;
    margin-top: 20px;
    padding: 13px 25px;
    border-radius: 7px;
    background: #75452b;
    color: white;
    text-decoration: none;
  }
  #menu {
    padding: 55px 8%;
    text-align: center;
  }
  .daftar {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 25px;
    margin-top: 30px;
  }
  article {
    background: white;
    padding: 25px;
    border-radius: 12px;
    width: 220px;
    box-shadow: 0 3px 12px #00000012;
  }
  .gambar {
    font-size: 55px;
    background: #f1e5d7;
    padding: 20px;
    border-radius: 10px;
  }
  article p {
    color: #8b512f;
    font-weight: bold;
  }
  footer {
    text-align: center;
    background: #3b2418;
    color: white;
    padding: 30px;
  }
  @media (max-width: 600px) {
    header { flex-direction: column; gap: 15px; }
    nav a { margin: 0 8px; }
    .hero h2 { font-size: 28px; }
  }
</style>
