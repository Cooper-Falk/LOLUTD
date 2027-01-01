<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Profile</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #0f1220; color: #eef0f8; }
    main { max-width: 480px; margin: 40px auto; padding: 0 24px; }
    label { display: block; margin-bottom: 16px; }
    input, textarea { display: block; box-sizing: border-box; width: 100%; margin-top: 4px; padding: 10px; border-radius: 6px; border: 1px solid #262b45; background: #191d33; color: inherit; font: inherit; }
    button { padding: 10px 20px; border: 0; border-radius: 6px; background: #5b6cff; color: #fff; font: inherit; cursor: pointer; }
  </style>
</head>
<body>
  <main>
    <h1>My Profile</h1>
    <p id="status">Loading...</p>
    <button id="login" hidden>Sign in with Discord</button>

    <form id="form" hidden>
      <label>Preferred name <input name="display_name" required maxlength="40"></label>
      <label>Riot ID <input name="riot_id" placeholder="Name#TAG" pattern=".+#.+" maxlength="30"></label>
      <label>Bio <textarea name="bio" rows="4" maxlength="500"></textarea></label>
      <button>Save</button>
      <button type="button" id="logout">Sign out</button>
    </form>
  </main>

  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <script>
    // Paste your two values from Supabase here
    const SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
    const SUPABASE_KEY = "YOUR-PUBLISHABLE-KEY";

    const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    const status = document.getElementById("status");
    const login = document.getElementById("login");
    const form = document.getElementById("form");

    login.onclick = async () => {
      const { error } = await db.auth.signInWithOAuth({
        provider: "discord",
        options: { redirectTo: location.origin + location.pathname }
      });
      if (error) status.textContent = error.message;
    };

    document.getElementById("logout").onclick = async () => {
      await db.auth.signOut();
      location.reload();
    };

    async function start() {
      const { data: { session } } = await db.auth.getSession();

      if (!session) {
        status.textContent = "Sign in to create your profile.";
        login.hidden = false;
        return;
      }

      const userId = session.user.id;
      const { data, error } = await db
        .from("profiles")
        .select("display_name, riot_id, bio")
        .eq("user_id", userId)
        .maybeSingle();

      if (error) {
        status.textContent = error.message;
        return;
      }

      status.textContent = data ? "Edit your profile." : "Create your profile.";
      form.elements.display_name.value = data?.display_name ?? "";
      form.elements.riot_id.value = data?.riot_id ?? "";
      form.elements.bio.value = data?.bio ?? "";
      form.hidden = false;

      form.onsubmit = async (event) => {
        event.preventDefault();
        status.textContent = "Saving...";
        const { error } = await db.from("profiles").upsert({
          user_id: userId,
          display_name: form.elements.display_name.value.trim(),
          riot_id: form.elements.riot_id.value.trim(),
          bio: form.elements.bio.value.trim()
        });
        status.textContent = error ? error.message : "Saved!";
      };
    }

    start();
  </script>
  <script src="nav.js"></script>
</body>
</html>
