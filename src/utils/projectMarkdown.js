const FRONT_MATTER_BOUNDARY = "---";

const IMAGE_BLOCK_PATTERN = /^!\[(.*?)\]\((.+?)(?:\s+"(.*?)")?\)$/;
const VIDEO_BLOCK_PATTERN = /^@\[video\]\((.+?)(?:\s+"(.*?)")?\)$/;
const HEADING_PATTERN = /^(#{1,6})\s+(.+)$/;
const LIST_ITEM_PATTERN = /^-\s+(.+)$/;

function stripWrappingQuotes(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }

  return value;
}

function coerceScalarValue(value) {
  const normalizedValue = stripWrappingQuotes(value.trim());

  if (normalizedValue === "true") {
    return true;
  }

  if (normalizedValue === "false") {
    return false;
  }

  if (normalizedValue !== "" && !Number.isNaN(Number(normalizedValue))) {
    return Number(normalizedValue);
  }

  return normalizedValue;
}

function parseFrontMatter(frontMatterSource) {
  const lines = frontMatterSource.split("\n");
  const frontMatter = {};

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trimEnd();

    if (!line.trim()) {
      continue;
    }

    const entryMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);

    if (!entryMatch) {
      continue;
    }

    const [, key, rawValue] = entryMatch;

    if (rawValue.trim()) {
      frontMatter[key] = coerceScalarValue(rawValue);
      continue;
    }

    const items = [];
    let cursor = index + 1;

    while (cursor < lines.length) {
      const itemLine = lines[cursor];
      const itemMatch = itemLine.match(/^\s*-\s+(.+)$/);

      if (!itemMatch) {
        break;
      }

      items.push(coerceScalarValue(itemMatch[1]));
      cursor += 1;
    }

    if (items.length) {
      frontMatter[key] = items;
      index = cursor - 1;
      continue;
    }

    frontMatter[key] = "";
  }

  return frontMatter;
}

function splitFrontMatter(documentSource) {
  const normalizedSource = documentSource.replace(/\r\n/g, "\n").trim();

  if (!normalizedSource.startsWith(`${FRONT_MATTER_BOUNDARY}\n`)) {
    return {
      frontMatter: {},
      body: normalizedSource,
    };
  }

  const lines = normalizedSource.split("\n");
  let boundaryIndex = -1;

  for (let index = 1; index < lines.length; index += 1) {
    if (lines[index].trim() === FRONT_MATTER_BOUNDARY) {
      boundaryIndex = index;
      break;
    }
  }

  if (boundaryIndex === -1) {
    return {
      frontMatter: {},
      body: normalizedSource,
    };
  }

  return {
    frontMatter: parseFrontMatter(lines.slice(1, boundaryIndex).join("\n")),
    body: lines.slice(boundaryIndex + 1).join("\n").trim(),
  };
}

function createSlugFromPath(filePath) {
  return filePath.split("/").pop().replace(/\.md$/i, "");
}

function isBlockBoundary(line) {
  const trimmedLine = line.trim();

  return (
    !trimmedLine ||
    HEADING_PATTERN.test(trimmedLine) ||
    LIST_ITEM_PATTERN.test(trimmedLine) ||
    IMAGE_BLOCK_PATTERN.test(trimmedLine) ||
    VIDEO_BLOCK_PATTERN.test(trimmedLine)
  );
}

function parseMarkdownBlocks(markdownSource) {
  const lines = markdownSource.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];

  for (let index = 0; index < lines.length; ) {
    const line = lines[index];
    const trimmedLine = line.trim();

    if (!trimmedLine) {
      index += 1;
      continue;
    }

    const headingMatch = trimmedLine.match(HEADING_PATTERN);

    if (headingMatch) {
      blocks.push({
        type: "heading",
        level: headingMatch[1].length,
        content: headingMatch[2].trim(),
      });
      index += 1;
      continue;
    }

    const imageMatch = trimmedLine.match(IMAGE_BLOCK_PATTERN);

    if (imageMatch) {
      blocks.push({
        type: "image",
        alt: imageMatch[1].trim(),
        src: imageMatch[2].trim(),
        caption: imageMatch[3]?.trim() || "",
      });
      index += 1;
      continue;
    }

    const videoMatch = trimmedLine.match(VIDEO_BLOCK_PATTERN);

    if (videoMatch) {
      blocks.push({
        type: "video",
        src: videoMatch[1].trim(),
        caption: videoMatch[2]?.trim() || "",
      });
      index += 1;
      continue;
    }

    const listMatch = trimmedLine.match(LIST_ITEM_PATTERN);

    if (listMatch) {
      const items = [];
      let cursor = index;

      while (cursor < lines.length) {
        const currentLine = lines[cursor].trim();
        const currentItemMatch = currentLine.match(LIST_ITEM_PATTERN);

        if (!currentItemMatch) {
          break;
        }

        items.push(currentItemMatch[1].trim());
        cursor += 1;
      }

      blocks.push({
        type: "list",
        items,
      });
      index = cursor;
      continue;
    }

    const paragraphLines = [];
    let cursor = index;

    while (cursor < lines.length && !isBlockBoundary(lines[cursor])) {
      paragraphLines.push(lines[cursor].trim());
      cursor += 1;
    }

    blocks.push({
      type: "paragraph",
      content: paragraphLines.join(" "),
    });
    index = cursor;
  }

  return blocks;
}

export function createProjectFromMarkdown(filePath, rawSource) {
  const { frontMatter, body } = splitFrontMatter(rawSource);
  const slug = frontMatter.slug || createSlugFromPath(filePath);
  const title = frontMatter.title || slug;
  const tags = Array.isArray(frontMatter.tags)
    ? frontMatter.tags.map((tag) => String(tag))
    : [];

  return {
    slug,
    title,
    category: frontMatter.category || "Projet",
    excerpt: frontMatter.excerpt || "",
    cover: frontMatter.cover || "",
    alt: frontMatter.alt || title,
    tags,
    featured: frontMatter.featured !== false,
    order: Number.isFinite(frontMatter.order) ? frontMatter.order : 999,
    client: frontMatter.client || "",
    year: frontMatter.year ? String(frontMatter.year) : "",
    markdown: body,
    content: parseMarkdownBlocks(body),
  };
}
