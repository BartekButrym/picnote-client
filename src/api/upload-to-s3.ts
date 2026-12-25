export type PresignedUpload = {
  url: string;
  fields: Record<string, string>;
};

export class S3UploadError extends Error {
  status: number;
  code: string | null;

  constructor(status: number, code: string | null) {
    super(code ?? `S3 ${status}`);
    this.status = status;
    this.code = code;
  }
}

export async function uploadToS3(upload: PresignedUpload, file: File) {
  const form = new FormData();

  Object.entries(upload.fields).forEach(([key, value]) =>
    form.append(key, value),
  );
  form.append("file", file);

  const res = await fetch(upload.url, { method: "POST", body: form });

  if (!res.ok) {
    const xml = await res.text().catch(() => "");
    const code = /<Code>(.+?)<\/Code>/.exec(xml)?.[1] ?? null;
    throw new S3UploadError(res.status, code);
  }
}
