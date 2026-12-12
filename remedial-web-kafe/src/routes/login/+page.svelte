
<script lang="ts">
  let email = $state('');
  let password = $state('');

  function login() {
    alert('Form login berhasil digunakan. Email: ' + email);
  }
</script>

<svelte:head>
  <title>Login - Kafe Kita</title>
</svelte:head>

<main>
  <form onsubmit={(e) => { e.preventDefault(); login(); }}>
    <h1>☕ KAFE KITA</h1>
    <h2>Login Admin</h2>
    <label>Email</label>
    <input type="email" bind:value={email} placeholder="Masukkan email" required />
    <label>Password</label>
    <input type="password" bind:value={password} placeholder="Masukkan password" required />
    <button type="submit">Login</button>
    <a href="/">Kembali ke Beranda</a>
  </form>
</main>

<style>
  :global(body) { margin: 0; background: #ead8c4; font-family: Arial; }
  main { min-height: 100vh; display: grid; place-items: center; }
  form { background: white; padding: 35px; border-radius: 15px; width: 300px; display: flex; flex-direction: column; gap: 14px; }
  h1, h2 { text-align: center; color: #542f1d; }
  input { padding: 12px; border: 1px solid #ccc; border-radius: 6px; }
  button { padding: 12px; background: #75452b; color: white; border: 0; border-radius: 6px; cursor: pointer; }
  a { text-align: center; color: #75452b; }
</style>
