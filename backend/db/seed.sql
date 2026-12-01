INSERT INTO genres (id, name, image_url)
VALUES
  ('midnight-chill', 'Midnight Chill', 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=88'),
  ('deep-focus', 'Deep Focus', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=88'),
  ('ambient', 'Ambient', 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=88')
ON CONFLICT (id) DO NOTHING;

INSERT INTO tracks (
  id,
  title,
  artist,
  album,
  duration_seconds,
  image_url,
  audio_key
)
VALUES
  ('midnight-reverie', 'Midnight Reverie', 'Luna Vale', 'Moonlit Melodies', 238, 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&q=88', 'tracks/midnight-reverie.m4a'),
  ('soft-horizons', 'Soft Horizons', 'Elian Roads', 'Afterglow', 252, 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=88', 'tracks/soft-horizons.m4a'),
  ('quiet-hours', 'Quiet Hours', 'Nocturne', 'Low Light', 211, 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=88', 'tracks/quiet-hours.m4a'),
  ('drift', 'Drift', 'Sable Coast', 'Blue Hour', 285, 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=600&q=88', 'tracks/drift.m4a')
ON CONFLICT (id) DO NOTHING;
