import React, { useState, useEffect } from 'react';

const FALLBACK_GRADIENTS = [
  ['#FF5841', '#C53678'],
  ['#FF7A66', '#FF5841'],
  ['#D94B8C', '#C53678'],
  ['#FF5841', '#E6452F'],
];

function hashSeed(str = '') {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getInitials(name = 'User') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function getPortraitUrls(name = 'User') {
  const hash = hashSeed(name);
  const gender = hash % 2 === 0 ? 'men' : 'women';
  const index = (hash >>> 1) % 100;
  return [
    `https://randomuser.me/api/portraits/med/${gender}/${index}.jpg`,
    `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`,
  ];
}

const Avatar = React.memo(({ name = 'User', className = '' }) => {
  const [stage, setStage] = useState(0);
  const urls = getPortraitUrls(name);

  useEffect(() => {
    setStage(0);
  }, [name]);

  if (stage >= urls.length) {
    const hash = hashSeed(name);
    const [from, to] = FALLBACK_GRADIENTS[hash % FALLBACK_GRADIENTS.length];
    return (
      <div
        className={`custom-avatar avatar-initials ${className}`}
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        role="img"
        aria-label={name}
        title={name}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={urls[stage]}
      alt={name}
      className={`custom-avatar ${className}`}
      loading="lazy"
      onError={() => setStage((prev) => prev + 1)}
    />
  );
});

Avatar.displayName = 'Avatar';

export default Avatar;

