/* eslint-disable react/prop-types */
import styles from "./ProjectRichContent.module.scss";

const INLINE_TOKEN_PATTERN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function transformVideoSource(source) {
  if (source.includes("youtube.com/watch?v=")) {
    const url = new URL(source);
    const videoId = url.searchParams.get("v");

    return videoId ? { type: "embed", src: `https://www.youtube.com/embed/${videoId}` } : null;
  }

  if (source.includes("youtu.be/")) {
    const videoId = source.split("youtu.be/")[1]?.split(/[?#]/)[0];

    return videoId ? { type: "embed", src: `https://www.youtube.com/embed/${videoId}` } : null;
  }

  if (source.includes("youtube.com/embed/")) {
    return { type: "embed", src: source };
  }

  if (source.includes("vimeo.com/")) {
    const videoId = source.split("vimeo.com/")[1]?.split(/[?#]/)[0];

    return videoId ? { type: "embed", src: `https://player.vimeo.com/video/${videoId}` } : null;
  }

  return { type: "file", src: source };
}

function renderInlineMarkdown(text) {
  const fragments = text.split(INLINE_TOKEN_PATTERN);

  return fragments
    .filter(Boolean)
    .map((fragment, index) => {
      if (fragment.startsWith("**") && fragment.endsWith("**")) {
        return (
          <strong className={styles.inlineStrong} key={`${fragment}-${index}`}>
            {fragment.slice(2, -2)}
          </strong>
        );
      }

      if (fragment.startsWith("*") && fragment.endsWith("*")) {
        return (
          <em className={styles.inlineEmphasis} key={`${fragment}-${index}`}>
            {fragment.slice(1, -1)}
          </em>
        );
      }

      if (fragment.startsWith("`") && fragment.endsWith("`")) {
        return (
          <span className={styles.inlineAccent} key={`${fragment}-${index}`}>
            {fragment.slice(1, -1)}
          </span>
        );
      }

      const linkMatch = fragment.match(/^\[(.+)\]\((.+)\)$/);

      if (linkMatch) {
        return (
          <a href={linkMatch[2]} key={`${fragment}-${index}`} target="_blank" rel="noreferrer">
            {linkMatch[1]}
          </a>
        );
      }

      return fragment;
    });
}

function renderBlock(block, index) {
  switch (block.type) {
    case "heading": {
      const level = Math.min(Math.max(block.level, 2), 4);
      const TagName = `h${level}`;

      return (
        <TagName
          className={`${styles.heading} ${
            level === 2 ? styles.headingLevel2 : level === 3 ? styles.headingLevel3 : styles.headingLevel4
          }`}
          key={`heading-${index}`}
        >
          {renderInlineMarkdown(block.content)}
        </TagName>
      );
    }

    case "paragraph":
      return (
        <p className={styles.paragraph} key={`paragraph-${index}`}>
          {renderInlineMarkdown(block.content)}
        </p>
      );

    case "list":
      return (
        <ul className={styles.list} key={`list-${index}`}>
          {block.items.map((item) => (
            <li key={item}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );

    case "image":
      return (
        <figure className={styles.media} key={`image-${index}`}>
          <img className={styles.image} src={block.src} alt={block.alt || ""} loading="lazy" decoding="async" />
          {block.caption ? <figcaption className={styles.caption}>{block.caption}</figcaption> : null}
        </figure>
      );

    case "video": {
      const videoSource = transformVideoSource(block.src);

      if (!videoSource) {
        return null;
      }

      return (
        <figure className={styles.media} key={`video-${index}`}>
          {videoSource.type === "embed" ? (
            <iframe
              className={styles.embed}
              src={videoSource.src}
              title={block.caption || `Video ${index + 1}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video className={styles.video} src={videoSource.src} controls preload="metadata" />
          )}
          {block.caption ? <figcaption className={styles.caption}>{block.caption}</figcaption> : null}
        </figure>
      );
    }

    default:
      return null;
  }
}

function ProjectRichContent({ blocks }) {
  return <div className={styles.content}>{blocks.map(renderBlock)}</div>;
}

export default ProjectRichContent;
