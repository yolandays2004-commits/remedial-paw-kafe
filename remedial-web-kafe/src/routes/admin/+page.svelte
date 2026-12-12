
<script lang="ts">
  import { onMount } from 'svelte';

  type Menu = {
    id: number;
    nama: string;
    harga: number;
  };

  let menu = $state<Menu[]>([]);
  let nama = $state('');
  let harga = $state(0);
  let pesan = $state('');
  let loading = $state(false);

  // Mengambil data menu dari API
  async function ambilMenu() {
    try {
      const response = await fetch('http://localhost:4000/api/menu');

      if (!response.ok) {
        throw new Error('Gagal mengambil data menu');
      }

      menu = await response.json();
      pesan = '';
    } catch (error) {
      pesan = 'Gagal terhubung ke server API.';
    }
  }

  onMount(() => {
    ambilMenu();
  });

  // Menambahkan menu
  async function tambahMenu() {
    if (!nama.trim() || Number(harga) <= 0) {
      pesan = 'Nama dan harga harus diisi dengan benar!';
      return;
    }

    loading = true;

    try {
      const response = await fetch('http://localhost:4000/api/menu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nama: nama.trim(),
          harga: Number(harga)
        })
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message);
      }

      nama = '';
      harga = 0;
      pesan = 'Menu berhasil ditambahkan!';
      await ambilMenu();
    } catch (error) {
      pesan = error instanceof Error
        ? error.message
        : 'Gagal menambahkan menu';
    } finally {
      loading = false;
    }
  }

  // Menghapus menu
  async function hapusMenu(id: number) {
    const konfirmasi = confirm('Yakin ingin menghapus menu ini?');

    if (!konfirmasi) return;

    try {
      const response = await fetch(
        `http://localhost:4000/api/menu/${id}`,
        { method: 'DELETE' }
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message);
      }

      pesan = 'Menu berhasil dihapus!';
      await ambilMenu();
    } catch (error) {
      pesan = error instanceof Error
        ? error.message
        : 'Gagal menghapus menu';
    }
  }

  // Format harga rupiah
  function formatRupiah(angka: number) {
    return new Intl.NumberFormat('id-ID').format(Number(angka));
  }
</script>

<svelte:head>
  <title>Admin - Kafe Kita</title>
</svelte:head>

<header>
  <h1>☕ KAFE KITA - ADMIN</h1>
  <a href="/">Lihat Website</a>
</header>

<main>
  <h2>Dashboard Admin</h2>
  <p>Kelola daftar menu kafe.</p>

  {#if pesan}
    <p class="pesan">{pesan}</p>
  {/if}

  <section class="form">
    <h3>Tambah Menu</h3>

    <form onsubmit={(e) => {
      e.preventDefault();
      tambahMenu();
    }}>
      <input
        placeholder="Nama menu"
        bind:value={nama}
        required
      />

      <input
        type="number"
        placeholder="Harga"
        bind:value={harga}
        min="1"
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Menyimpan...' : 'Tambah Menu'}
      </button>
    </form>
  </section>

  <section>
    <h3>Daftar Menu</h3>

    {#if menu.length === 0}
      <p>Belum ada data menu.</p>
    {:else}
      <table>
        <thead>
          <tr>
            <th>Nama Menu</th>
            <th>Harga</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {#each menu as item (item.id)}
            <tr>
              <td>{item.nama}</td>
              <td>Rp {formatRupiah(item.harga)}</td>
              <td>
                <button
                  class="hapus"
                  onclick={() => hapusMenu(item.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    {/if}
  </section>
</main>

<style>
  :global(body) {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #fffaf4;
    color: #35251d;
  }

  header {
    background: #3b2418;
    color: white;
    padding: 20px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  header a {
    color: white;
  }

  main {
    max-width: 900px;
    margin: 40px auto;
    padding: 20px;
  }

  .form, section {
    background: white;
    padding: 25px;
    border-radius: 10px;
    margin: 20px 0;
  }

  input {
    padding: 12px;
    margin: 5px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }

  button {
    background: #75452b;
    color: white;
    padding: 11px 18px;
    border: 0;
    border-radius: 5px;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.6;
  }

  .hapus {
    background: #a83232;
  }

  .pesan {
    background: #f1e5d7;
    padding: 12px;
    border-radius: 6px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th, td {
    padding: 14px;
    border-bottom: 1px solid #ddd;
    text-align: left;
  }
</style>
