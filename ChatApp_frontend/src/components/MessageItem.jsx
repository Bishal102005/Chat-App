import React, { useState, useRef, useEffect } from 'react';

const getAvatarUrl = (name) => {
  return `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${encodeURIComponent(name)}`;
};

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below if clipboard API is blocked (e.g. non-secure context)
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(textarea);
  return copied;
}

const PREVIEW_CHAR_LIMIT = 200;
const MINI_PREVIEW_CHAR_LIMIT = 140;
const PREVIEW_LINE_LIMIT = 4;

function getTruncatedText(text, maxChars) {
  const lines = text.split('\n');
  let clipped = text;
  let wasTruncated = false;

  if (lines.length > PREVIEW_LINE_LIMIT) {
    clipped = lines.slice(0, PREVIEW_LINE_LIMIT).join('\n');
    wasTruncated = true;
  }

  const chars = Array.from(clipped);
  if (chars.length > maxChars) {
    clipped = chars.slice(0, maxChars).join('').trimEnd();
    wasTruncated = true;
  }

  return { clipped, wasTruncated };
}

const MessageItem = React.memo(({ msg, isMini = false }) => {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const resetTimerRef = useRef(null);
  const canCopy = !msg.audio && typeof msg.text === 'string' && msg.text.length > 0;

  const charLimit = isMini ? MINI_PREVIEW_CHAR_LIMIT : PREVIEW_CHAR_LIMIT;
  const { clipped, wasTruncated } = !msg.audio && typeof msg.text === 'string'
    ? getTruncatedText(msg.text, charLimit)
    : { clipped: '', wasTruncated: false };

  const displayedText = wasTruncated && !isExpanded ? `${clipped}...` : msg.text;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (!canCopy) return;
    const ok = await copyTextToClipboard(msg.text);
    if (!ok) return;

    setCopied(true);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`message-wrapper ${isMini ? 'mini' : ''} ${msg.isMe ? 'me' : 'them'}`}>
      <img
        src={getAvatarUrl(msg.sender)}
        alt={msg.sender}
        className={`message-avatar ${isMini ? 'mini' : ''}`}
        loading="lazy"
      />
      <div className="message-content">
        <span className="sender-name">{msg.isMe ? 'You' : msg.sender}</span>
        <div className={`message-bubble ${isMini ? 'mini' : ''}`}>
          {msg.audio ? (
            <div className={`voice-message ${isMini ? 'mini' : ''}`}>
              <audio src={msg.audio} controls />
            </div>
          ) : (
            <span style={{ whiteSpace: 'pre-wrap' }}>
              {displayedText}
              {wasTruncated && (
                <>
                  {' '}
                  <button
                    type="button"
                    className="see-more-btn"
                    onClick={() => setIsExpanded((prev) => !prev)}
                  >
                    {isExpanded ? 'See less' : 'See more'}
                  </button>
                </>
              )}
            </span>
          )}
        </div>
        {(msg.time || canCopy) && (
          <div className={`message-footer ${isMini ? 'mini' : ''}`}>
            {msg.time && <span className="message-time">{msg.time}</span>}
            {canCopy && (
              <button
                type="button"
                className={`copy-msg-btn ${isMini ? 'mini' : ''} ${copied ? 'copied' : ''}`}
                onClick={handleCopy}
                title={copied ? 'Copied!' : 'Copy message'}
                aria-label={copied ? 'Copied!' : 'Copy message'}
              >
                {copied ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

MessageItem.displayName = 'MessageItem';

export default MessageItem;
