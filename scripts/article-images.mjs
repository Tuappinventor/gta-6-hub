import sharp from 'sharp';

export const bucket = 'article-images';

const legacyName = /^(?:[a-f0-9]{24}|portada-editorial-vice-hub)\.png$/;
const variants = [
  { directory: 'thumb', width: 640, targetBytes: 85_000 },
  { directory: 'cover', width: 1280, targetBytes: 300_000 }
];

export async function allowWebpUploads(storage) {
  const { data: settings, error } = await storage.getBucket(bucket);
  if (error) throw error;

  const types = settings.allowed_mime_types;
  if (!types?.length || types.some(type => ['image/webp', 'image/*', '*/*'].includes(type))) return;

  const { error: updateError } = await storage.updateBucket(bucket, {
    public: settings.public,
    fileSizeLimit: settings.file_size_limit,
    allowedMimeTypes: [...types, 'image/webp']
  });
  if (updateError) throw updateError;
}

export function coverPath(name) {
  return `cover/${name.replace(/\.png$/, '.webp')}`;
}

export async function encodeWebp(input, { width, targetBytes }) {
  for (const quality of [82, 74, 66, 58]) {
    const output = await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();
    if (output.length <= targetBytes) return output;
  }

  return sharp(input)
    .resize({ width: Math.round(width * 0.8), withoutEnlargement: true })
    .webp({ quality: 58 })
    .toBuffer();
}

export async function storedImageExists(storage, path) {
  const slash = path.lastIndexOf('/');
  const directory = slash < 0 ? '' : path.slice(0, slash);
  const name = path.slice(slash + 1);
  const { data, error } = await storage.list(directory, { search: name, limit: 100 });
  if (error) throw error;
  return data.some(file => file.name === name);
}

async function ensureVariant(storage, path, input, variant) {
  if (await storedImageExists(storage, path)) return 0;

  const image = await encodeWebp(await input(), variant);
  const { error } = await storage.upload(path, image, {
    contentType: 'image/webp',
    cacheControl: '31536000',
    upsert: false
  });
  if (error && !/already exists|duplicate/i.test(error.message)) throw error;
  return image.length;
}

export async function storeWebpVariants(storage, name, input) {
  const webpName = name.replace(/\.png$/, '.webp');
  let original;
  const getInput = async () => original ??= await input();
  let coverBytes = 0;

  // Upload the thumbnail first so a published cover always has both sizes.
  for (const variant of variants) {
    coverBytes = await ensureVariant(storage, `${variant.directory}/${webpName}`, getInput, variant);
  }

  return coverBytes;
}

export async function downloadOriginal(storage, name) {
  const { data, error } = await storage.download(name);
  if (error) throw error;
  return Buffer.from(await data.arrayBuffer());
}

export async function migrateLegacyCovers(db, deadline) {
  const storage = db.storage.from(bucket);
  const { data: { publicUrl: prefix } } = storage.getPublicUrl('');
  let cursor;
  let converted = 0;
  let failures = 0;

  while (Date.now() < deadline) {
    const query = db.from('articles')
      .select('id,image_url')
      .like('image_url', `${prefix}%.png`)
      .order('id')
      .limit(50);
    if (cursor) query.gt('id', cursor);

    const { data: rows, error } = await query;
    if (error) throw error;
    if (!rows.length) break;

    for (const row of rows) {
      if (Date.now() >= deadline) return { converted, failures };
      cursor = row.id;
      const name = row.image_url.slice(prefix.length);
      if (!row.image_url.startsWith(prefix) || !legacyName.test(name)) continue;

      try {
        await storeWebpVariants(storage, name, () => downloadOriginal(storage, name));
        const { data: { publicUrl } } = storage.getPublicUrl(coverPath(name));
        const { data, error: updateError } = await db.from('articles')
          .update({ image_url: publicUrl })
          .eq('id', row.id)
          .eq('image_url', row.image_url)
          .select('id');
        if (updateError) throw updateError;
        converted += data.length;
      } catch (error) {
        failures++;
        console.warn(`No se pudo optimizar la portada ${name}:`, error.message);
      }
    }
  }

  return { converted, failures };
}
