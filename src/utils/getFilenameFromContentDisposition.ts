const ENCODED_FILENAME_PATTERN = /filename\*=UTF-8'[^']*'([^;\s]+)/i;
const QUOTED_FILENAME_PATTERN = /filename="((?:\\.|[^"\\])+)"/i;

const decodeFilename = (encodedFilename: string) => {
  try {
    return decodeURIComponent(encodedFilename);
  } catch {
    return null;
  }
};

const getFilenameFromContentDisposition = (header: string | null): string | null => {
  const encodedFilename = header?.match(ENCODED_FILENAME_PATTERN)?.[1];
  const decodedFilename = encodedFilename ? decodeFilename(encodedFilename) : null;

  if (decodedFilename) {
    return decodedFilename;
  }

  const quotedFilename = header?.match(QUOTED_FILENAME_PATTERN)?.[1];

  return quotedFilename ? quotedFilename.replace(/\\(.)/g, '$1') : null;
};

export default getFilenameFromContentDisposition;
